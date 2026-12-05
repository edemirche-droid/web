import {SHEETS_CONFIG} from '../config/sheets';
import type {
  BlogCategory,
  BlogPost,
  SheetsContentResponse,
  SimulatorItem,
} from '../types';

type RawRow = Record<string, unknown>;

const CORE_CATEGORIES: Array<Exclude<BlogCategory, 'Tümü'>> = [
  'Ayırma İşlemleri',
  'Kütle ve Enerji Denkliği',
  'Termodinamik',
  'Reaksiyon Mühendisliği',
  'Laboratuvar',
];

function normalizeLookupKey(key: string): string {
  return key
    .trim()
    .toLocaleLowerCase('tr-TR')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .replace(/[^a-z0-9]/g, '');
}

function buildNormalizedRowMap(row: RawRow): Map<string, unknown> {
  const map = new Map<string, unknown>();
  for (const [key, value] of Object.entries(row)) {
    const normalized = normalizeLookupKey(key);
    if (normalized && !map.has(normalized)) {
      map.set(normalized, value);
    }
  }
  return map;
}

function pickString(rowMap: Map<string, unknown>, normalizedKeys: string[]): string {
  for (const key of normalizedKeys) {
    const val = rowMap.get(key);
    if (typeof val === 'string' && val.trim()) {
      return val.trim();
    }
    if (typeof val === 'number' && Number.isFinite(val)) {
      return String(val);
    }
  }
  return '';
}

function pickNumber(
  rowMap: Map<string, unknown>,
  normalizedKeys: string[],
): number | null {
  for (const key of normalizedKeys) {
    const val = rowMap.get(key);
    if (typeof val === 'number' && Number.isFinite(val)) {
      return val;
    }
    if (typeof val === 'string' && val.trim()) {
      const parsed = Number(val.replace(',', '.'));
      if (Number.isFinite(parsed)) {
        return parsed;
      }
    }
  }
  return null;
}

function isPublishedStatus(status: string): boolean {
  const normalized = normalizeLookupKey(status);
  return (
    normalized === 'yayinda' ||
    normalized === 'published' ||
    normalized === 'aktif'
  );
}

function normalizeCategory(raw: string): string {
  const cleaned = raw.trim();
  if (!cleaned) return 'Genel';
  const matched = CORE_CATEGORIES.find(
    (c) =>
      c.toLocaleLowerCase('tr-TR') === cleaned.toLocaleLowerCase('tr-TR'),
  );
  return matched ?? cleaned;
}

function parseSheetDate(rawDate: string): string {
  if (!rawDate) {
    return new Date().toISOString().slice(0, 10);
  }
  // GG.AA.YYYY veya GG/AA/YYYY Türkçe tarih formatı desteği
  const trMatch = rawDate.match(/^(\d{1,2})[./](\d{1,2})[./](\d{4})$/);
  if (trMatch) {
    const day = trMatch[1].padStart(2, '0');
    const month = trMatch[2].padStart(2, '0');
    const year = trMatch[3];
    return `${year}-${month}-${day}`;
  }
  const parsedDate = new Date(rawDate);
  if (!Number.isNaN(parsedDate.getTime())) {
    return parsedDate.toISOString().slice(0, 10);
  }
  return new Date().toISOString().slice(0, 10);
}

function slugify(value: string): string {
  return value
    .toLocaleLowerCase('tr-TR')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function sanitizeHttpUrl(raw: string): string | undefined {
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
  } catch {
    // geçersiz URL
  }
  return undefined;
}

export function normalizeImageUrl(raw: string): string | undefined {
  const safeUrl = sanitizeHttpUrl(raw);
  if (!safeUrl) return undefined;

  try {
    const parsed = new URL(safeUrl);
    if (parsed.hostname === 'drive.google.com') {
      const filePathMatch = parsed.pathname.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
      const idFromQuery = parsed.searchParams.get('id');
      const fileId = filePathMatch?.[1] || idFromQuery;

      if (fileId && /^[a-zA-Z0-9_-]+$/.test(fileId)) {
        return `https://drive.google.com/thumbnail?id=${fileId}&sz=w1600`;
      }
    }
  } catch {
    // URL ayrıştırılamazsa güvenli URL'yi koru
  }

  return safeUrl;
}

export function parseGoogleDocsLink(
  raw: string,
): {openUrl: string; previewUrl: string} | null {
  const trimmed = raw.trim();
  if (!trimmed || /\s/.test(trimmed)) return null;

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return null;
  }

  if (
    (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') ||
    parsed.hostname !== 'docs.google.com'
  ) {
    return null;
  }

  const pubMatch = parsed.pathname.match(
    /^\/document\/(?:u\/\d+\/)?d\/e\/([a-zA-Z0-9_-]{10,200})\/pub(?:\/|$)/,
  );
  if (pubMatch) {
    const pubId = pubMatch[1];
    return {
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
      openUrl: `https://docs.google.com/document/d/${docId}/view`,
      previewUrl: `https://docs.google.com/document/d/${docId}/preview`,
    };
  }

  return null;
}

function normalizeBlogRow(row: RawRow, index: number): BlogPost | null {
  const rowMap = buildNormalizedRowMap(row);

  const title = pickString(rowMap, ['title', 'baslik', 'ad']);
  if (!title) return null;

  // Yalnızca Durumu "Yayında" olan blog içeriklerini göster
  const status = pickString(rowMap, ['durum', 'status', 'yayindurumu']);
  if (!isPublishedStatus(status)) {
    return null;
  }

  const rawContent = pickString(rowMap, [
    'content',
    'icerik',
    'body',
    'metin',
    'yazi',
  ]);

  const explicitDocUrl = pickString(rowMap, [
    'dokuman',
    'docs',
    'googledocs',
    'doclink',
    'belge',
  ]);

  const docsFromContent = parseGoogleDocsLink(rawContent);
  const docsFromField = parseGoogleDocsLink(explicitDocUrl);
  const googleDocs = docsFromContent || docsFromField;

  const preResolvedContent = pickString(rowMap, [
    'doccontent',
    'resolvedcontent',
    'belgemetni',
  ]);

  const content = preResolvedContent || (docsFromContent ? '' : rawContent);

  const rawExcerpt = pickString(rowMap, [
    'excerpt',
    'ozet',
    'kisaaciklama',
    'aciklama',
    'summary',
  ]);

  const excerpt =
    rawExcerpt ||
    (content
      ? content
          .replace(/[#*`>$]/g, '')
          .replace(/\s+/g, ' ')
          .trim()
          .slice(0, 180)
      : googleDocs
        ? 'Google Docs üzerinden yayınlanan teknik içerik — tam metni okumak için yazıyı açın.'
        : '');

  const rawId = pickString(rowMap, ['id', 'slug']);
  const id = rawId || `${slugify(title) || 'yazi'}-${index + 1}`;

  const category = normalizeCategory(
    pickString(rowMap, ['category', 'kategori', 'katagori']),
  );

  const author = pickString(rowMap, ['author', 'yazar']) || 'ChemUnity';

  const rawDate = pickString(rowMap, [
    'publishedat',
    'date',
    'tarih',
    'yayintarihi',
  ]);
  const publishedAt = parseSheetDate(rawDate);

  const explicitMinutes = pickNumber(rowMap, [
    'readminutes',
    'okumasuresi',
    'dakika',
  ]);
  const wordCount = content ? content.trim().split(/\s+/).length : 0;
  const readMinutes =
    explicitMinutes && explicitMinutes > 0
      ? Math.round(explicitMinutes)
      : googleDocs && wordCount === 0
        ? 4
        : Math.max(1, Math.round(wordCount / 180));

  const coverImage = normalizeImageUrl(
    pickString(rowMap, [
      'kapakgorseli',
      'kapak',
      'gorsel',
      'gorselurl',
      'fotograf',
      'foto',
      'resim',
      'image',
      'imageurl',
      'cover',
      'coverimage',
      'thumbnail',
    ]),
  );

  return {
    id,
    title,
    category,
    author,
    publishedAt,
    readMinutes,
    excerpt,
    content: content || (googleDocs ? '' : excerpt),
    coverImage,
    googleDocsUrl: googleDocs?.openUrl,
    googleDocsPreviewUrl: googleDocs?.previewUrl,
  };
}

function normalizeSimulatorRow(
  row: RawRow,
  index: number,
): SimulatorItem | null {
  const rowMap = buildNormalizedRowMap(row);

  const title = pickString(rowMap, ['title', 'name', 'baslik', 'ad']);
  if (!title) return null;

  const status = pickString(rowMap, ['status', 'durum']) || 'Planlanıyor';
  if (!isPublishedStatus(status)) {
    return null;
  }

  const rawId = pickString(rowMap, ['id', 'slug']);
  const id = rawId || `${slugify(title) || 'simulasyon'}-${index + 1}`;

  const code =
    pickString(rowMap, ['code', 'kod']) ||
    `MODÜL ${String(index + 1).padStart(2, '0')}`;

  const desc = pickString(rowMap, [
    'desc',
    'description',
    'aciklama',
    'kisaaciklama',
    'ozet',
  ]);

  const scope = pickString(rowMap, ['scope', 'kapsam', 'tags', 'etiketler']);

  const url = sanitizeHttpUrl(
    pickString(rowMap, ['url', 'link', 'baglanti']),
  );

  const coverImage = normalizeImageUrl(
    pickString(rowMap, [
      'kapakgorseli',
      'kapak',
      'gorsel',
      'gorselurl',
      'fotograf',
      'foto',
      'resim',
      'image',
      'imageurl',
      'cover',
      'coverimage',
      'thumbnail',
    ]),
  );

  return {
    id,
    code,
    title,
    status,
    desc,
    scope,
    url,
    coverImage,
  };
}

export async function fetchSheetsContent(
  externalSignal?: AbortSignal,
): Promise<SheetsContentResponse> {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(
    () => controller.abort(),
    SHEETS_CONFIG.timeoutMs,
  );

  const onExternalAbort = () => controller.abort();
  externalSignal?.addEventListener('abort', onExternalAbort, {once: true});

  try {
    console.info('[ChemUnity Sheets] İstek gönderiliyor:', SHEETS_CONFIG.apiUrl);

    const response = await fetch(SHEETS_CONFIG.apiUrl, {
      method: 'GET',
      cache: 'no-store',
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`Sunucu yanıt hatası (${response.status})`);
    }

    const payload: unknown = await response.json();
    console.info('[ChemUnity Sheets] Ham JSON yanıtı:', payload);

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error('Geçersiz JSON veri formatı alındı.');
    }

    const data = payload as Record<string, unknown>;
    const rawBlog = Array.isArray(data.blog) ? data.blog : [];
    const rawSimulators = Array.isArray(data.simulators)
      ? data.simulators
      : Array.isArray(data['simülatör'])
        ? data['simülatör']
        : Array.isArray(data.simulator)
          ? data.simulator
          : [];

    const blog = rawBlog
      .filter((item): item is RawRow => Boolean(item && typeof item === 'object'))
      .map((item, idx) => normalizeBlogRow(item, idx))
      .filter((item): item is BlogPost => item !== null);

    const simulators = rawSimulators
      .filter((item): item is RawRow => Boolean(item && typeof item === 'object'))
      .map((item, idx) => normalizeSimulatorRow(item, idx))
      .filter((item): item is SimulatorItem => item !== null);

    console.info('[ChemUnity Sheets] İşlenen içerik özeti:', {
      hamBlogSayisi: rawBlog.length,
      yayindakiBlogSayisi: blog.length,
      hamSimulatorSayisi: rawSimulators.length,
      yayindakiSimulatorSayisi: simulators.length,
    });

    return {blog, simulators};
  } catch (err) {
    if (!externalSignal?.aborted) {
      console.error('[ChemUnity Sheets] Veri çekme hatası:', err);
    }
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw new Error(
        'Bağlantı zaman aşımına uğradı. Lütfen tekrar deneyin.',
      );
    }
    throw err instanceof Error
      ? err
      : new Error('Google Sheets verileri alınırken bir hata oluştu.');
  } finally {
    window.clearTimeout(timeoutId);
    externalSignal?.removeEventListener('abort', onExternalAbort);
  }
}

export interface GoogleDocsFetchResult {
  ok: boolean;
  content?: string;
  openUrl?: string;
  previewUrl?: string;
  accessDenied?: boolean;
  message?: string;
}

export async function fetchGoogleDocsContent(
  docUrl: string,
  signal?: AbortSignal,
): Promise<GoogleDocsFetchResult> {
  // 1. Önce yerleşik sunucu / Netlify Function (/api/gdocs) dene
  try {
    const response = await fetch(
      `/api/gdocs?url=${encodeURIComponent(docUrl)}`,
      {
        method: 'GET',
        cache: 'no-store',
        signal,
      },
    );

    const contentType = (response.headers.get('content-type') || '').toLowerCase();
    if (contentType.includes('application/json')) {
      const payload = (await response.json()) as GoogleDocsFetchResult;
      return payload;
    }
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw err;
    }
  }

  // 2. Statik barındırmada (örn. yalnızca dist yüklenen Netlify Drop) Apps Script docUrl desteğini dene
  try {
    const separator = SHEETS_CONFIG.apiUrl.includes('?') ? '&' : '?';
    const fallbackUrl = `${SHEETS_CONFIG.apiUrl}${separator}docUrl=${encodeURIComponent(docUrl)}`;
    const fallbackRes = await fetch(fallbackUrl, {
      method: 'GET',
      cache: 'no-store',
      signal,
    });

    if (fallbackRes.ok) {
      const payload = (await fallbackRes.json()) as Partial<GoogleDocsFetchResult>;
      if (payload && payload.ok === true && typeof payload.content === 'string') {
        return {
          ok: true,
          content: payload.content,
          openUrl: payload.openUrl,
          previewUrl: payload.previewUrl,
        };
      }
      if (payload && payload.ok === false && payload.message) {
        return {
          ok: false,
          accessDenied: Boolean(payload.accessDenied),
          message: payload.message,
        };
      }
    }
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw err;
    }
  }

  return {
    ok: false,
    message:
      'Bu statik yayında Google Docs metni doğrudan okunamadı. Netlify üzerinden tam repo/netlify.toml ile yayınlayın veya Google Apps Script üzerinden belge metnini aktarın.',
  };
}
