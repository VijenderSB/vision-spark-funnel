import { useState } from "react";
import fallbackBanner from "@/assets/cataract-surgery-lens-restoration.png.asset.json";

export function BannerBackdrop({ image, alt = "Cataract surgery and intraocular lens restoration illustration", width = 1916, height = 821 }: { image?: string; alt?: string; width?: number; height?: number }) {
  const [failedImage, setFailedImage] = useState<string>();
  const useFallback = !image || failedImage === image;
  return <>
    <img src={useFallback ? fallbackBanner.url : image} alt={useFallback ? "Cataract surgery and intraocular lens restoration illustration" : alt} width={useFallback ? 1916 : width} height={useFallback ? 821 : height} fetchPriority="high" onError={() => { if (image) setFailedImage(image); }} className="absolute inset-0 h-full w-full object-cover object-center" />
    <div className="absolute inset-0 bg-gradient-to-r from-primary/85 via-primary/40 to-primary/10" />
  </>;
}