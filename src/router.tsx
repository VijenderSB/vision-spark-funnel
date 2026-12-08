import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { createIsomorphicFn } from "@tanstack/react-start";
import { setResponseHeader } from "@tanstack/react-start/server";
import { routeTree } from "./routeTree.gen";
import { buildCsp, createNonce } from "./lib/security/csp";

// One nonce per page request; the matching Content-Security-Policy header is set here so the
// header and the <script nonce="…"> attributes always agree.
const getCspNonce = createIsomorphicFn()
  .server(() => {
    const nonce = createNonce();
    setResponseHeader("Content-Security-Policy", buildCsp(nonce));
    return nonce;
  })
  .client(() => document.querySelector<HTMLMetaElement>('meta[property="csp-nonce"]')?.content);

export const getRouter = () => {
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
    ssr: { nonce: getCspNonce() },
  });

  return router;
};
