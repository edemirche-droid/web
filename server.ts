import express from 'express';
import type {Request, Response} from 'express';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const MAX_DOC_BYTES = 512 * 1024; // 512 KB güvenli metin sınırı

type ParsedGoogleDoc =
  | {kind: 'standard'; docId: string; openUrl: string; previewUrl: string}
  | {kind: 'published'; pubId: string; openUrl: string; previewUrl: string};

function parseStrictGoogleDocsUrl(rawUrl: string): ParsedGoogleDoc | null {
  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed.length > 512) return null;

  let parsed: URL;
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

function cleanGoogleDocsMarkdown(raw: string): string {
  const withoutBom = raw.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');

  // Google Docs Markdown çıktısındaki gömülü base64 referans görsellerini ve kırık işaretçileri temizle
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

function decodeHtmlEntities(text: string): string {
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

function extractTextFromPublishedHtml(html: string): string {
  // Yalnızca gövde/contents alanından güvenli düz metin ve başlık çıkar (HTML enjekte edilmez)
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

function isLoginHtmlResponse(contentType: string, body: string): boolean {
  if (!contentType.includes('text/html')) return false;
  return (
    body.includes('accounts.google.com') ||
    body.includes('ServiceLogin') ||
    /<title>\s*Google\s+Docs\s*-\s*Sign\s+in/i.test(body)
  );
}

async function fetchTextLimited(
  targetUrl: string,
  acceptHeader: string,
): Promise<{ok: boolean; status: number; contentType: string; text: string}> {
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

async function startServer() {
  const app = express();
  app.disable('x-powered-by');

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ok: true});
  });

  app.get('/api/gdocs', async (req: Request, res: Response) => {
    const rawUrl = typeof req.query.url === 'string' ? req.query.url : '';
    const doc = parseStrictGoogleDocsUrl(rawUrl);

    if (!doc) {
      res.status(400).json({
        ok: false,
        message:
          'Geçerli bir Google Docs bağlantısı bulunamadı (docs.google.com/document/d/...).',
      });
      return;
    }

    try {
      if (doc.kind === 'published') {
        const result = await fetchTextLimited(
          doc.previewUrl,
          'text/html,application/xhtml+xml;q=0.9',
        );

        if (result.status === 401 || result.status === 403) {
          res.status(403).json({
            ok: false,
            accessDenied: true,
            openUrl: doc.openUrl,
            previewUrl: doc.previewUrl,
            message:
              'Bu Google Docs belgesi herkese açık değil. Belgede Paylaş → Bağlantıya sahip herkes görüntüleyebilir seçeneğini açın.',
          });
          return;
        }

        if (!result.ok) {
          res.status(result.status || 502).json({
            ok: false,
            openUrl: doc.openUrl,
            previewUrl: doc.previewUrl,
            message: 'Yayınlanmış Google Docs belgesi alınamadı.',
          });
          return;
        }

        const extracted = extractTextFromPublishedHtml(result.text);
        res.json({
          ok: true,
          format: 'txt',
          content: extracted,
          openUrl: doc.openUrl,
          previewUrl: doc.previewUrl,
        });
        return;
      }

      // Standart Google Docs: önce Markdown dışa aktarımı dene, olmazsa düz metne düş
      const mdExportUrl = `https://docs.google.com/document/d/${doc.docId}/export?format=md`;
      let usedFormat: 'md' | 'txt' = 'md';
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
        res.status(403).json({
          ok: false,
          accessDenied: true,
          openUrl: doc.openUrl,
          previewUrl: doc.previewUrl,
          message:
            'Bu Google Docs belgesi herkese açık değil. Belgede Paylaş → Bağlantıya sahip herkes görüntüleyebilir seçeneğini açın.',
        });
        return;
      }

      if (fetchResult.status === 404) {
        res.status(404).json({
          ok: false,
          openUrl: doc.openUrl,
          previewUrl: doc.previewUrl,
          message:
            'Google Docs belgesi bulunamadı. Bağlantıyı ve belge kimliğini kontrol edin.',
        });
        return;
      }

      if (!fetchResult.ok) {
        res.status(502).json({
          ok: false,
          openUrl: doc.openUrl,
          previewUrl: doc.previewUrl,
          message: `Google Docs içeriği alınamadı (HTTP ${fetchResult.status}).`,
        });
        return;
      }

      const content =
        usedFormat === 'md'
          ? cleanGoogleDocsMarkdown(fetchResult.text)
          : fetchResult.text.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').trim();

      res.json({
        ok: true,
        format: usedFormat,
        content,
        openUrl: doc.openUrl,
        previewUrl: doc.previewUrl,
      });
    } catch {
      res.status(504).json({
        ok: false,
        openUrl: doc.openUrl,
        previewUrl: doc.previewUrl,
        message: 'Google Docs bağlantısı zaman aşımına uğradı.',
      });
    }
  });

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get(/^\/(?!api\/).*/, (_req: Request, res: Response) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build bulunamadı.');
      }
    });
  } else {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[ChemUnity] Sunucu http://0.0.0.0:${PORT} adresinde hazır`);
  });
}

startServer().catch((err) => {
  console.error('[ChemUnity] Sunucu başlatma hatası:', err);
  process.exit(1);
});
