import manufacturerBanner from "@/assets/iol-manufacturer-banner.jpg";
import manufacturerBanner2 from "@/assets/iol-manufacturer-banner-2.jpg";
import monofocalBanner from "@/assets/iol-monofocal-banner.jpg";
import monofocalBanner2 from "@/assets/iol-monofocal-banner-2.jpg";
import edofBanner from "@/assets/iol-edof-banner.jpg";
import edofBanner2 from "@/assets/iol-edof-banner-2.jpg";
import multifocalBanner from "@/assets/iol-multifocal-banner.jpg";
import multifocalBanner2 from "@/assets/iol-multifocal-banner-2.jpg";
import toricBanner from "@/assets/iol-toric-banner.jpg";
import toricBanner2 from "@/assets/iol-toric-banner-2.jpg";

const manufacturerBanners = [manufacturerBanner, manufacturerBanner2];
const monofocalBanners = [monofocalBanner, monofocalBanner2];
const edofBanners = [edofBanner, edofBanner2];
const multifocalBanners = [multifocalBanner, multifocalBanner2];
const toricBanners = [toricBanner, toricBanner2];

function pickBanner(banners: string[]) {
  return banners[Math.floor(Math.random() * banners.length)] ?? banners[0];
}

export function getIolManufacturerBanner() {
  return pickBanner(manufacturerBanners);
}

export function getIolBrandBanner(type: string) {
  const normalizedType = type.toLowerCase();

  if (normalizedType.includes("toric")) return pickBanner(toricBanners);
  if (normalizedType.includes("edof") || normalizedType.includes("extended")) return pickBanner(edofBanners);
  if (
    normalizedType.includes("trifocal") ||
    normalizedType.includes("multifocal") ||
    normalizedType.includes("full visual range") ||
    normalizedType.includes("presbyopia")
  ) return pickBanner(multifocalBanners);

  return pickBanner(monofocalBanners);
}