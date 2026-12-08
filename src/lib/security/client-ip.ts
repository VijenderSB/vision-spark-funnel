// Works out the visitor's IP address for rate limiting.
//
// The site sits behind Hostinger's CDN, which adds the address it saw to X-Forwarded-For.
// A visitor can put any value at the START of that header, so the left-most entry cannot be
// trusted. The right-most public address is the one our own proxy chain recorded.

const PRIVATE = [
  /^10\./, /^127\./, /^169\.254\./, /^172\.(1[6-9]|2\d|3[01])\./, /^192\.168\./, /^100\.(6[4-9]|[7-9]\d|1[01]\d|12[0-7])\./,
  /^0\./, /^::1$/, /^f[cd][0-9a-f]{2}:/i, /^fe80:/i, /^::ffff:(10|127|192\.168)\./i,
];

const isPublic = (ip: string) => ip.length > 0 && !PRIVATE.some((re) => re.test(ip));

function clean(value: string): string {
  return value.trim().replace(/^\[|\](:\d+)?$/g, "").replace(/^(\d+\.\d+\.\d+\.\d+):\d+$/, "$1").slice(0, 64);
}

export function clientIp(headers: Headers): string {
  const chain = (headers.get("x-forwarded-for") ?? "").split(",").map(clean).filter(Boolean);
  for (let i = chain.length - 1; i >= 0; i--) {
    if (isPublic(chain[i])) return chain[i];
  }
  const real = clean(headers.get("x-real-ip") ?? "");
  if (real) return real;
  return chain[0] || "unknown";
}
