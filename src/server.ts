import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";
import { getLegacyRedirect } from "./lib/legacy-redirects";
import { ADMIN_ENABLED } from "./lib/site-features";
import { clientIp } from "./lib/security/client-ip";
import { createRateLimiter } from "./lib/security/rate-limit";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!body.includes('"unhandled":true') || !body.includes('"message":"HTTPError"')) {
    return response;
  }

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

// Keep error pages and private areas out of search results. A header is used because
// not-found pages and the admin area render the site-wide "index" robots meta tag.
const PRIVATE_PATHS = ["/admin", "/auth"];

function withRobotsHeader(pathname: string, response: Response): Response {
  const isPrivate = PRIVATE_PATHS.some((path) => pathname === path || pathname.startsWith(`${path}/`));
  if (!isPrivate && response.status < 400) return response;
  const headers = new Headers(response.headers);
  headers.set("X-Robots-Tag", "noindex, nofollow");
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}

// ---- Request firewall: runs before any page or server action ----------------------------

const ALLOWED_METHODS = new Set(["GET", "HEAD", "POST", "OPTIONS"]);
// Probes for files and software this site does not have (WordPress, PHP, config and VCS files).
const PROBE_PATH = /(^|\/)\.(?!well-known(\/|$))[^/]*|\.(php\d?|phtml|asp|aspx|jsp|cgi|pl|sql|bak|old|orig|swp|ini|conf|cfg|log|sh|env|ya?ml|tar|gz|zip|rar|7z)$|^\/(wp-admin|wp-login|wp-includes|wp-content\/plugins|wp-json|xmlrpc|phpmyadmin|pma|cgi-bin|vendor|node_modules|server-status|actuator|owa|ecp|autodiscover)(\/|$)/i;
const SERVER_FN_PREFIX = "/_serverFn/";
const MAX_ACTION_BYTES = 64 * 1024;
const MAX_URL_LENGTH = 4096;
const actionLimiter = createRateLimiter(30, 60_000);

const plain = (status: number, body: string, extra: Record<string, string> = {}) =>
  new Response(body, {
    status,
    headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store", "X-Robots-Tag": "noindex, nofollow", ...extra },
  });

function requestHost(request: Request): string {
  return (request.headers.get("x-forwarded-host") || request.headers.get("host") || "").split(",")[0].trim().toLowerCase();
}

/** Returns a refusal Response, or undefined when the request may continue. */
function firewall(request: Request, url: URL): Response | undefined {
  if (!ALLOWED_METHODS.has(request.method)) return plain(405, "Method not allowed", { Allow: "GET, HEAD, POST, OPTIONS" });
  if (request.url.length > MAX_URL_LENGTH) return plain(414, "URI too long");
  let path: string;
  try {
    path = decodeURIComponent(url.pathname);
  } catch {
    return plain(400, "Bad request");
  }
  if (path.includes("\0") || path.includes("..") || PROBE_PATH.test(path)) return plain(404, "Not found");

  const isAction = url.pathname.startsWith(SERVER_FN_PREFIX);
  if (request.method === "POST" && !isAction) return plain(405, "Method not allowed", { Allow: "GET, HEAD" });
  if (!isAction) return undefined;

  // Server actions: same-site callers only (blocks cross-site form posts / CSRF).
  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite && fetchSite !== "same-origin" && fetchSite !== "same-site" && fetchSite !== "none") {
    return plain(403, "Forbidden");
  }
  const origin = request.headers.get("origin");
  if (origin) {
    let originHost = "";
    try {
      originHost = new URL(origin).host.toLowerCase();
    } catch {
      return plain(403, "Forbidden");
    }
    if (originHost !== requestHost(request)) return plain(403, "Forbidden");
  }
  if (request.method === "POST") {
    const length = Number(request.headers.get("content-length") ?? "NaN");
    if (!Number.isFinite(length)) return plain(411, "Length required");
    if (length > MAX_ACTION_BYTES) return plain(413, "Payload too large");
    if (!actionLimiter(clientIp(request.headers))) return plain(429, "Too many requests. Please wait a minute and try again.", { "Retry-After": "60" });
  }
  return undefined;
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const requestUrl = new URL(request.url);
      const blocked = firewall(request, requestUrl);
      if (blocked) return blocked;
      // One permanent hop: old WordPress URLs end in "/" and may also have a new address.
      const trimmed = requestUrl.pathname.length > 1 ? requestUrl.pathname.replace(/\/+$/, "") : requestUrl.pathname;
      const destination = getLegacyRedirect(trimmed) ?? (trimmed !== requestUrl.pathname ? trimmed : undefined);
      // Bare domain → www (production origin), combined with any legacy redirect in a single 301.
      const host = (request.headers.get("x-forwarded-host") || request.headers.get("host") || "").split(",")[0].trim().toLowerCase().replace(/:\d+$/, "");
      if (host === "cataractrx.com") {
        return Response.redirect(`https://www.cataractrx.com${destination ?? requestUrl.pathname}${requestUrl.search}`, 301);
      }
      if (destination) {
        return Response.redirect(new URL(`${destination}${requestUrl.search}`, requestUrl.origin), 301);
      }
      if (!ADMIN_ENABLED && PRIVATE_PATHS.some((path) => trimmed === path || trimmed.startsWith(`${path}/`))) {
        return Response.redirect(new URL("/", requestUrl.origin), 302);
      }
      const handler = await getServerEntry();
      const response = await normalizeCatastrophicSsrResponse(await handler.fetch(request, env, ctx));
      return withRobotsHeader(requestUrl.pathname, response);
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8", "X-Robots-Tag": "noindex, nofollow" },
      });
    }
  },
};
