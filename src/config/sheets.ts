/**
 * Merkezi Google Sheets (Apps Script Web App) API yapılandırması.
 * Ortam değişkeni (VITE_SHEETS_API_URL) tanımlıysa onu kullanır;
 * tanımlı değilse varsayılan ChemUnity Web App URL'sine düşer.
 */
const DEFAULT_SHEETS_API_URL =
  'https://script.google.com/macros/s/AKfycbw1pdgEXgwzXFhQNJQesQy5ceyhiUsvfeibqJLyLaF6iyGNITIZOkQPidTB9HkurjF7/exec';

function resolveSheetsApiUrl(): string {
  const envUrl = (
    import.meta.env.VITE_SHEETS_API_URL as string | undefined
  )?.trim();
  const candidate = envUrl || DEFAULT_SHEETS_API_URL;

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'https:') {
      throw new Error('Yalnızca HTTPS bağlantıları desteklenir.');
    }
    return parsed.toString();
  } catch {
    return DEFAULT_SHEETS_API_URL;
  }
}

export const SHEETS_CONFIG = {
  apiUrl: resolveSheetsApiUrl(),
  timeoutMs: 12000,
} as const;
