const MAX_DOC_BYTES = 512 * 1024;

function parseStrictGoogleDocsUrl(rawUrl) {
  const trimmed = typeof rawUrl === 'string' ? rawUrl.trim() : '';
  if (!trimmed || trimmed.length > 512) return null;

  let parsed;
  try {
    parsed = new URL(trimmed);
  } catch {
    return null;
  }

  if (parsed.protocol !== 'https:' || parsed.hostname !== 'docs.google.com') {
    return null;
  }

  const pubMatch = parsed.pathname.match(
    /^\/document\/(?:u\/\d+\/)?d\/e\/([a-zA-Z0-9_-]{10,200})\/pub(?:\/|$)/,
  );
  if (pubMatch) {
    const pubId = pubMatch[1];
    return {
      kind: 'published',
      pubId,
      openUrl: `https://docs.google.com/document/d/e/${pubId}/pub`,
      previewUrl: `https://docs.google.com/document/d/e/${pubId}/pub?embedded=true`,
    };
  }

  const docMatch = parsed.pathname.match(
    /^\/document\/(?:u\/\d+\/)?d\/([a-zA-Z0-9_-]{10,120})(?:\/|$)/,
  );
  if (docMatch) {
    const docId = docMatch[1];
    return {
      kind: 'standard',
      docId,
      openUrl: `https://docs.google.com/document/d/${docId}/view`,
      previewUrl: `https://docs.google.com/document/d/${docId}/preview`,
    };
  }

  return null;
}

function cleanGoogleDocsMarkdown(raw) {
  const withoutBom = raw.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
  const cleanedLines = withoutBom
    .split('\n')
    .filter((line) => !/^\[image\d+\]:\s*<data:/i.test(line.trim()))
    .map((line) =>
      line
        .replace(/!\[([^\]]*)\]\[image\d+\]/gi, '')
        .replace(/\\([.\-()_#*+!])/g, '$1'),
    );

  return cleanedLines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}

function decodeHtmlEntities(text) {
  return text
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&#(\d+);/g, (_m, code) => {
      const n = Number(code);
      return Number.isFinite(n) && n > 0 && n < 0x10ffff
        ? String.fromCodePoint(n)
        : '';
    });
}

function extractTextFromPublishedHtml(html) {
  const contentsMatch = html.match(
    /<div[^>]*id=["']contents["'][^>]*>([\s\S]*?)<\/div>\s*<div[^>]*id=["']footer["']/i,
  );
  const bodyHtml = contentsMatch ? contentsMatch[1] : html;

  const stripped = bodyHtml
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<h1[^>]*>([\s\S]*?)<\/h1>/gi, '\n## $1\n')
    .replace(/<h2[^>]*>([\s\S]*?)<\/h2>/gi, '\n## $1\n')
    .replace(/<h3[^>]*>([\s\S]*?)<\/h3>/gi, '\n### $1\n')
    .replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, '\n- $1')
    .replace(/<\/(p|div|tr|h4|h5|h6)>/gi, '\n\n')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, '');

  return decodeHtmlEntities(stripped)
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function isLoginHtmlResponse(contentType, body) {
  if (!contentType.includes('text/html')) return false;
  return (
    body.includes('accounts.google.com') ||
    body.includes('ServiceLogin') ||
    /<title>\s*Google\s+Docs\s*-\s*Sign\s+in/i.test(body)
  );
}

async function fetchTextLimited(targetUrl, acceptHeader) {
  const response = await fetch(targetUrl, {
    method: 'GET',
    redirect: 'follow',
    signal: AbortSignal.timeout(10000),
    headers: {
      Accept: acceptHeader,
      'User-Agent': 'ChemUnity-Reader/1.0',
    },
  });

  const contentType = (response.headers.get('content-type') || '').toLowerCase();
  const buffer = await response.arrayBuffer();
  const sliced =
    buffer.byteLength > MAX_DOC_BYTES ? buffer.slice(0, MAX_DOC_BYTES) : buffer;
  const text = new TextDecoder('utf-8').decode(sliced);

  return {
    ok: response.ok,
    status: response.status,
    contentType,
    text,
  };
}

function jsonResponse(status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

export default async function handler(request) {
  const reqUrl = new URL(request.url);
  const rawUrl = reqUrl.searchParams.get('url') || '';
  const doc = parseStrictGoogleDocsUrl(rawUrl);

  if (!doc) {
    return jsonResponse(400, {
      ok: false,
      message:
        'Geçerli bir Google Docs bağlantısı bulunamadı (docs.google.com/document/d/...).',
    });
  }

  try {
    if (doc.kind === 'published') {
      const result = await fetchTextLimited(
        doc.previewUrl,
        'text/html,application/xhtml+xml;q=0.9',
      );

      if (result.status === 401 || result.status === 403) {
        return jsonResponse(403, {
          ok: false,
          accessDenied: true,
          openUrl: doc.openUrl,
          previewUrl: doc.previewUrl,
          message:
            'Bu Google Docs belgesi herkese açık değil. Belgede Paylaş → Bağlantıya sahip herkes görüntüleyebilir seçeneğini açın.',
        });
      }

      if (!result.ok) {
        return jsonResponse(result.status || 502, {
          ok: false,
          openUrl: doc.openUrl,
          previewUrl: doc.previewUrl,
          message: 'Yayınlanmış Google Docs belgesi alınamadı.',
        });
      }

      return jsonResponse(200, {
        ok: true,
        format: 'txt',
        content: extractTextFromPublishedHtml(result.text),
        openUrl: doc.openUrl,
        previewUrl: doc.previewUrl,
      });
    }

    const mdExportUrl = `https://docs.google.com/document/d/${doc.docId}/export?format=md`;
    let usedFormat = 'md';
    let fetchResult = await fetchTextLimited(
      mdExportUrl,
      'text/markdown, text/plain;q=0.9',
    );

    if (
      !fetchResult.ok &&
      (fetchResult.status === 400 ||
        fetchResult.status === 415 ||
        fetchResult.status === 501)
    ) {
      usedFormat = 'txt';
      const txtExportUrl = `https://docs.google.com/document/d/${doc.docId}/export?format=txt`;
      fetchResult = await fetchTextLimited(txtExportUrl, 'text/plain;q=0.9');
    }

    if (
      fetchResult.status === 401 ||
      fetchResult.status === 403 ||
      isLoginHtmlResponse(fetchResult.contentType, fetchResult.text)
    ) {
      return jsonResponse(403, {
        ok: false,
        accessDenied: true,
        openUrl: doc.openUrl,
        previewUrl: doc.previewUrl,
        message:
          'Bu Google Docs belgesi herkese açık değil. Belgede Paylaş → Bağlantıya sahip herkes görüntüleyebilir seçeneğini açın.',
      });
    }

    if (fetchResult.status === 404) {
      return jsonResponse(404, {
        ok: false,
        openUrl: doc.openUrl,
        previewUrl: doc.previewUrl,
        message:
          'Google Docs belgesi bulunamadı. Bağlantıyı ve belge kimliğini kontrol edin.',
      });
    }

    if (!fetchResult.ok) {
      return jsonResponse(502, {
        ok: false,
        openUrl: doc.openUrl,
        previewUrl: doc.previewUrl,
        message: `Google Docs içeriği alınamadı (HTTP ${fetchResult.status}).`,
      });
    }

    const content =
      usedFormat === 'md'
        ? cleanGoogleDocsMarkdown(fetchResult.text)
        : fetchResult.text.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').trim();

    return jsonResponse(200, {
      ok: true,
      format: usedFormat,
      content,
      openUrl: doc.openUrl,
      previewUrl: doc.previewUrl,
    });
  } catch {
    return jsonResponse(504, {
      ok: false,
      openUrl: doc.openUrl,
      previewUrl: doc.previewUrl,
      message: 'Google Docs bağlantısı zaman aşımına uğradı.',
    });
  }
}
