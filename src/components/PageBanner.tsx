import type { ReactNode } from "react";
import legalBanner from "@/assets/banner-legal.jpg";

type PageBannerProps = {
  image: string;
  alt: string;
  children: ReactNode;
  maxWidth?: string;
};

export function PageBanner({ image, alt, children, maxWidth = "max-w-6xl" }: PageBannerProps) {
  return (
    <section className="relative isolate min-h-[360px] overflow-hidden border-b border-border bg-primary sm:min-h-[430px]">
      <img src={image} alt={alt} width={1600} height={686} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover object-center" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary/25" />
      <div className={`relative mx-auto flex min-h-[360px] ${maxWidth} items-end px-4 py-12 sm:min-h-[430px] sm:px-6 sm:py-16`}>
        <div className="w-full">
        {children}
        <p className="mt-5 text-xs leading-5 text-primary-foreground/80">Topic illustration; not a documented patient outcome or verified facility photograph. Educational content may be AI-assisted.</p>
        </div>
      </div>
    </section>
  );
}

export function LegalPageBanner({ title, introduction }: { title: string; introduction: string }) {
  return (
    <PageBanner image={legalBanner} alt="Protected eye-care information and policies" maxWidth="max-w-3xl">
      <p className="text-xs font-semibold uppercase text-accent-on-dark">Patient information</p>
      <h1 className="mt-3 text-3xl font-bold text-primary-foreground sm:text-5xl">{title}</h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-primary-foreground/85 sm:text-lg">{introduction}</p>
    </PageBanner>
  );
}