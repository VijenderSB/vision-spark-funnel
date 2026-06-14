import type { ReactNode } from "react";

type PageBannerProps = {
  image: string;
  alt: string;
  children: ReactNode;
  maxWidth?: string;
};

export function PageBanner({ image, alt, children, maxWidth = "max-w-6xl" }: PageBannerProps) {
  return (
    <section className="relative isolate overflow-hidden border-b border-border bg-primary">
      <img src={image} alt={alt} width={1600} height={686} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover object-center" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary/10" />
      <div className={`relative mx-auto ${maxWidth} px-4 py-14 sm:px-6 sm:py-20`}>
        {children}
      </div>
    </section>
  );
}

export function LegalPageBanner({ title, introduction }: { title: string; introduction: string }) {
  return (
    <PageBanner image={legalBanner} alt="Protected eye-care information and policies" maxWidth="max-w-3xl">
      <h1 className="text-3xl font-bold tracking-tight text-primary-foreground sm:text-5xl">{title}</h1>
      <p className="mt-4 max-w-2xl text-primary-foreground/80">{introduction}</p>
    </PageBanner>
  );
}

import legalBanner from "@/assets/banner-legal.jpg";