import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { socialLinks } from "@/lib/social";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import type { ReactNode } from "react";

import appCss from "../styles.css?url";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ForumWidget } from "@/components/ForumWidget";
import { FORUM_ENABLED } from "@/lib/site-features";
import { SitewideScreeningEnquiry } from "@/components/SitewideScreeningEnquiry";
import { AppointmentPopup } from "@/components/AppointmentPopup";
import { AditiChat } from "@/components/aditi/AditiChat";
import { WhatsAppButton } from "@/components/WhatsAppButton";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "google-site-verification", content: "Ey8DiXT94092DaZpEURvV1OffSb3BRIh6sMMCSE8ZOI" },
      { title: "CataractRx" },
      { name: "description", content: "Patient education about cataract surgery, lens options, risks, recovery and insurance checks in India." },
      { name: "author", content: "DrishtiCare" },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
      { property: "og:title", content: "CataractRx" },
      { property: "og:description", content: "Patient education about cataract surgery, lens options, risks, recovery and insurance checks in India." },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "CataractRx" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:site", content: "@DrishtiCare" },
      { name: "twitter:title", content: "CataractRx" },
      { name: "twitter:description", content: "Patient education about cataract surgery, lens options, risks, recovery and insurance checks in India." },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", type: "image/png", href: "/favicon.png" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "CataractRx",
          url: "https://www.cataractrx.com",
          areaServed: ["Delhi", "Noida", "Gurugram", "Ghaziabad", "Faridabad", "Greater Noida"],
          sameAs: socialLinks.map((s) => s.href),
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

const GOOGLE_TAG_ID = "G-SYC7NFLPR6";

function RootShell({ children }: { children: ReactNode }) {
  const nonce = useRouter().options.ssr?.nonce;
  return (
    <html lang="en">
      <head>
        {/* Google tag (G-SYC7NFLPR6) — first in <head> as Google instructs. */}
        <script async nonce={nonce} src={`https://www.googletagmanager.com/gtm.js?id=${GOOGLE_TAG_ID}`} />
        <script
          nonce={nonce}
          dangerouslySetInnerHTML={{
            __html: "window.dataLayer = window.dataLayer || [];\nfunction gtag(){dataLayer.push(arguments);}\ngtag('js', new Date());",
          }}
        />
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <Header />
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
      <SitewideScreeningEnquiry />
      <Footer />
      {FORUM_ENABLED && <ForumWidget />}
      <AppointmentPopup />
      <WhatsAppButton />
      <AditiChat />
    </QueryClientProvider>
  );
}
