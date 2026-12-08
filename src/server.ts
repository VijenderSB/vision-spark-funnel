import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";
import { getLegacyRedirect } from "./lib/legacy-redirects";
import { ADMIN_ENABLED } from "./lib/site-features";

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

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const requestUrl = new URL(request.url);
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
