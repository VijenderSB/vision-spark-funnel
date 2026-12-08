// Content Security Policy. Pages get a fresh random nonce per request: only <script> tags that
// carry it (our own bundles, the Google tag and the framework's hydration data) can run, so an
// injected script is refused by the browser even if it reaches the page.

const GOOGLE_CONNECT = [
  "https://*.google-analytics.com",
  "https://analytics.google.com",
  "https://*.analytics.google.com",
  "https://*.googletagmanager.com",
  "https://www.google.com",
  "https://stats.g.doubleclick.net",
].join(" ");

export function buildCsp(nonce?: string): string {
  const script = nonce
    ? // 'strict-dynamic' lets nonce-trusted scripts load their own chunks (Vite, Google tag).
      // 'unsafe-inline' and https: are ignored by modern browsers when a nonce is present;
      // they only keep very old browsers working.
      `script-src 'nonce-${nonce}' 'strict-dynamic' 'unsafe-inline' https:`
    : "script-src 'self' https://*.googletagmanager.com";
  return [
    "default-src 'self'",
    "base-uri 'none'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "frame-src 'none'",
    "object-src 'none'",
    "worker-src 'self'",
    "manifest-src 'self'",
    "media-src 'self'",
    script,
    "script-src-attr 'none'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: https:",
    "font-src 'self' data:",
    `connect-src 'self' https://*.supabase.co wss://*.supabase.co ${GOOGLE_CONNECT}`,
    "upgrade-insecure-requests",
  ].join("; ");
}

export function createNonce(): string {
  const bytes = new Uint8Array(18);
  globalThis.crypto.getRandomValues(bytes);
  return btoa(String.fromCharCode(...bytes));
}
