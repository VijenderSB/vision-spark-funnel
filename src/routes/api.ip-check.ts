import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { clientIp } from "@/lib/security/client-ip";

// TEMPORARY: confirms which address the rate limiter sees behind Hostinger's CDN.
// Shows callers only their own address and the shape of the proxy headers. Remove after checking.
export const Route = createFileRoute("/api/ip-check")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const xff = (request.headers.get("x-forwarded-for") ?? "").split(",").map((s) => s.trim()).filter(Boolean);
        return Response.json(
          {
            chosen: clientIp(request.headers),
            xffEntries: xff.length,
            xffLast: xff.at(-1) ?? null,
            xffFirst: xff[0] ?? null,
            xRealIp: request.headers.get("x-real-ip"),
            proxyHeaders: [...request.headers.keys()].filter((k) => /forward|real|client|cdn|hcdn|via|true/i.test(k)),
          },
          { headers: { "cache-control": "no-store", "X-Robots-Tag": "noindex, nofollow" } },
        );
      },
    },
  },
});
