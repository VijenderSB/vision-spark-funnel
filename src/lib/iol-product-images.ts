import clareonVivityAsset from "@/assets/iol-products/clareon-vivity.png";
import luxsmartAsset from "@/assets/iol-products/luxsmart.png";
import panoptixAsset from "@/assets/iol-products/panoptix.webp";
import tecnisEyhanceAsset from "@/assets/iol-products/tecnis-eyhance.jpg";
import tecnisPureSeeAsset from "@/assets/iol-products/tecnis-puresee.png";
import tecnisSynergyAsset from "@/assets/iol-products/tecnis-synergy.png";
import vivityAsset from "@/assets/iol-products/vivity.png";

type ProductImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export const iolProductImages: Record<string, ProductImage> = {
  panoptix: { src: panoptixAsset, alt: "PanOptix trifocal intraocular lens", width: 200, height: 200 },
  vivity: { src: vivityAsset, alt: "AcrySof IQ Vivity extended depth of focus intraocular lens", width: 425, height: 371 },
  clareon: { src: clareonVivityAsset, alt: "Clareon Vivity extended depth of focus intraocular lens", width: 425, height: 371 },
  "tecnis-eyhance": { src: tecnisEyhanceAsset, alt: "TECNIS Eyhance intraocular lens", width: 350, height: 274 },
  "tecnis-puresee": { src: tecnisPureSeeAsset, alt: "TECNIS PureSee extended depth of focus intraocular lens", width: 425, height: 371 },
  "tecnis-synergy": { src: tecnisSynergyAsset, alt: "TECNIS Synergy intraocular lens", width: 425, height: 371 },
  luxsmart: { src: luxsmartAsset, alt: "LuxSmart intraocular lens by Bausch + Lomb", width: 425, height: 371 },
};

export function getIolProductImage(slug: string) {
  return iolProductImages[slug];
}