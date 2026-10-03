import clareonVivityAsset from "@/assets/iol-products/clareon-vivity.png.json";
import luxsmartAsset from "@/assets/iol-products/luxsmart.png.json";
import panoptixAsset from "@/assets/iol-products/panoptix.webp.json";
import tecnisEyhanceAsset from "@/assets/iol-products/tecnis-eyhance.jpg.json";
import tecnisPureSeeAsset from "@/assets/iol-products/tecnis-puresee.png.json";
import tecnisSynergyAsset from "@/assets/iol-products/tecnis-synergy.png.json";
import vivityAsset from "@/assets/iol-products/vivity.png.json";

type ProductImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export const iolProductImages: Record<string, ProductImage> = {
  panoptix: { src: panoptixAsset.url, alt: "PanOptix trifocal intraocular lens", width: 200, height: 200 },
  vivity: { src: vivityAsset.url, alt: "AcrySof IQ Vivity extended depth of focus intraocular lens", width: 425, height: 371 },
  clareon: { src: clareonVivityAsset.url, alt: "Clareon Vivity extended depth of focus intraocular lens", width: 425, height: 371 },
  "tecnis-eyhance": { src: tecnisEyhanceAsset.url, alt: "TECNIS Eyhance intraocular lens", width: 350, height: 274 },
  "tecnis-puresee": { src: tecnisPureSeeAsset.url, alt: "TECNIS PureSee extended depth of focus intraocular lens", width: 425, height: 371 },
  "tecnis-synergy": { src: tecnisSynergyAsset.url, alt: "TECNIS Synergy intraocular lens", width: 425, height: 371 },
  luxsmart: { src: luxsmartAsset.url, alt: "LuxSmart intraocular lens by Bausch + Lomb", width: 425, height: 371 },
};

export function getIolProductImage(slug: string) {
  return iolProductImages[slug];
}