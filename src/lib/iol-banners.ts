import manufacturerBanner from "@/assets/iol-manufacturer-banner.jpg";
import monofocalBanner from "@/assets/iol-monofocal-banner.jpg";
import edofBanner from "@/assets/iol-edof-banner.jpg";
import multifocalBanner from "@/assets/iol-multifocal-banner.jpg";
import toricBanner from "@/assets/iol-toric-banner.jpg";

export const iolManufacturerBanner = manufacturerBanner;

export function getIolBrandBanner(type: string) {
  const normalizedType = type.toLowerCase();

  if (normalizedType.includes("toric")) return toricBanner;
  if (normalizedType.includes("edof") || normalizedType.includes("extended")) return edofBanner;
  if (
    normalizedType.includes("trifocal") ||
    normalizedType.includes("multifocal") ||
    normalizedType.includes("full visual range") ||
    normalizedType.includes("presbyopia")
  ) return multifocalBanner;

  return monofocalBanner;
}