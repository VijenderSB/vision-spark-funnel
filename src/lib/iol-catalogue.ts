export type IolBrand = {
  name: string;
  slug: string;
  type: string;
  feature: string;
  benefit: string;
};

export type IolManufacturer = {
  name: string;
  slug: string;
  types: string;
  material: string;
  features: string;
  benefits: string;
  brands: IolBrand[];
};

const brand = (name: string, slug: string, type: string, feature: string, benefit: string): IolBrand => ({
  name, slug, type, feature, benefit,
});

export const iolManufacturers: IolManufacturer[] = [
  {
    name: "Alcon", slug: "alcon", types: "Monofocal, enhanced monofocal, trifocal, EDOF and toric", material: "Hydrophobic acrylic; UV and blue-light filtering options", features: "Aspheric optics, foldable delivery systems, presbyopia-correcting and astigmatism-correcting designs", benefits: "Broad vision-range choices, strong distance clarity and reduced dependence on spectacles with premium models",
    brands: [
      brand("Clareon", "clareon", "Monofocal and premium platforms", "Glistening-resistant hydrophobic acrylic platform with a precision edge", "Clear distance vision with a modern delivery platform"),
      brand("AcrySof IQ", "acrysof-iq", "Monofocal", "Aspheric optic designed to reduce spherical aberration", "Reliable distance-focused vision after cataract surgery"),
      brand("PanOptix", "panoptix", "Trifocal", "Diffractive optic designed for near, intermediate and distance focus", "Reduced spectacle dependence across common daily distances"),
      brand("Vivity", "vivity", "Non-diffractive EDOF", "Wavefront-shaping extended-range optic", "Distance and intermediate vision with a low-halo design philosophy"),
      brand("IQ Toric", "iq-toric", "Toric monofocal", "Cylinder correction with axis alignment marks", "Sharper unaided distance vision for suitable eyes with astigmatism"),
    ],
  },
  {
    name: "Johnson & Johnson Vision", slug: "johnson-johnson-vision", types: "Monofocal, enhanced monofocal, EDOF, hybrid multifocal, full-range and toric", material: "Hydrophobic acrylic with UV-filtering chromophore", features: "Aspheric design, chromatic-aberration correction, continuous-range and toric platforms", benefits: "High-quality contrast, useful intermediate vision and options for spectacle independence or astigmatism correction",
    brands: [
      brand("TECNIS 1-Piece", "tecnis-1-piece", "Monofocal", "Aspheric optic with chromatic-aberration correction", "High-quality distance vision with a familiar monofocal profile"),
      brand("TECNIS Eyhance", "tecnis-eyhance", "Enhanced monofocal", "Continuous power profile for improved intermediate function", "Distance clarity plus more useful arm's-length vision than a standard monofocal"),
      brand("TECNIS Symfony OptiBlue", "tecnis-symfony-optiblue", "EDOF", "Diffractive extended-range optic with violet-light filtering", "Continuous distance-to-intermediate vision and reduced spectacle use"),
      brand("TECNIS Synergy", "tecnis-synergy", "Hybrid multifocal/EDOF", "Combined technologies for a broad continuous visual range", "Useful near through distance vision for suitable patients"),
      brand("TECNIS Toric II", "tecnis-toric-ii", "Toric monofocal", "Enhanced rotational stability with astigmatism correction", "Clearer distance vision in suitable astigmatic eyes"),
      brand("TECNIS PureSee", "tecnis-puresee", "Non-diffractive EDOF", "Purely refractive optic providing extended depth of focus", "Distance and intermediate vision with a monofocal-like visual-disturbance profile"),
      brand("TECNIS Odyssey", "tecnis-odyssey", "Full visual range", "Presbyopia-correcting optic designed for continuous vision", "Greater spectacle independence from near through distance for suitable eyes"),
    ],
  },
  {
    name: "ZEISS", slug: "zeiss", types: "Monofocal, trifocal, EDOF, toric and trifocal-toric", material: "Hydrophobic or hydrophilic acrylic with hydrophobic surface, depending on model", features: "Aspheric optics, multiple focal zones, preloaded systems and toric alignment options", benefits: "Choice across visual ranges, good intermediate performance and correction of corneal astigmatism",
    brands: [
      brand("CT LUCIA", "ct-lucia", "Monofocal", "Aspheric hydrophobic acrylic optic in a preloaded system", "Consistent distance-focused vision and controlled delivery"),
      brand("CT ASPHINA", "ct-asphina", "Monofocal", "Aspheric foldable acrylic design", "Clear distance vision through a small incision"),
      brand("AT LISA tri", "at-lisa-tri", "Trifocal", "Diffractive trifocal optic", "Near, intermediate and distance vision with reduced spectacle dependence"),
      brand("AT LARA", "at-lara", "EDOF", "Extended-depth optic with chromatic-aberration correction", "A broad distance-to-intermediate range"),
      brand("AT TORBI", "at-torbi", "Toric", "Bitoric optic with astigmatism correction", "Improved vision for suitable eyes with corneal astigmatism"),
    ],
  },
  {
    name: "Bausch + Lomb", slug: "bausch-lomb", types: "Monofocal, enhanced-range, EDOF and toric", material: "Hydrophobic or hydrophilic acrylic, depending on model", features: "Aspheric aberration-neutral optics, selected glistening-free material claims and toric designs", benefits: "Stable image quality, useful depth of focus and aberration-neutral options",
    brands: [
      brand("enVista", "envista", "Monofocal", "Aberration-neutral hydrophobic acrylic optic", "Stable distance image quality with a glistening-free material claim"),
      brand("Akreos AO", "akreos-ao", "Monofocal", "Aberration-neutral aspheric optic", "Consistent optical performance across a range of pupil sizes"),
      brand("LuxSmart", "luxsmart", "EDOF", "Non-diffractive extended-depth design", "Distance and intermediate function with fewer diffractive light effects"),
      brand("enVista Toric", "envista-toric", "Toric monofocal", "Astigmatism-correcting aberration-neutral optic", "Sharper distance vision for suitable astigmatic eyes"),
    ],
  },
  {
    name: "Rayner", slug: "rayner", types: "Monofocal, enhanced monofocal, trifocal and toric", material: "Hydrophilic acrylic with UV protection", features: "Single-use preloaded injector, aspheric optics and compact premium optic designs", benefits: "Small-incision delivery, intermediate or full-range options and astigmatism correction",
    brands: [
      brand("RayOne Aspheric", "rayone-aspheric", "Monofocal", "Aspheric optic in a fully preloaded injector", "Controlled small-incision delivery and distance clarity"),
      brand("RayOne EMV", "rayone-emv", "Enhanced monofocal", "Non-diffractive enhanced-range optic", "Distance and intermediate function using an enhanced monofocal approach"),
      brand("RayOne Trifocal", "rayone-trifocal", "Trifocal", "Diffractive trifocal optic", "Near, intermediate and distance vision"),
      brand("RayOne Toric", "rayone-toric", "Toric", "Astigmatism correction in a preloaded platform", "Improved unaided vision for suitable astigmatic eyes"),
    ],
  },
  {
    name: "HOYA Surgical Optics", slug: "hoya-surgical-optics", types: "Monofocal, trifocal and toric", material: "Hydrophobic acrylic with UV filtering", features: "Preloaded injectors, aspheric optics, textured optic edge and premium multifocal platforms", benefits: "Controlled delivery, clear distance vision and premium options for broader visual range",
    brands: [
      brand("Vivinex", "vivinex", "Monofocal", "Aspheric hydrophobic acrylic optic with a textured edge", "Clear distance-focused vision and controlled preloaded delivery"),
      brand("iSert", "isert", "Monofocal", "Preloaded hydrophobic acrylic lens system", "Efficient small-incision implantation"),
      brand("Vivinex Gemetric", "vivinex-gemetric", "Trifocal", "Diffractive trifocal optic", "A broad range of near, intermediate and distance vision"),
      brand("Vivinex Toric", "vivinex-toric", "Toric", "Toric hydrophobic acrylic platform", "Distance clarity with corneal astigmatism correction"),
    ],
  },
  {
    name: "BVI / PhysIOL", slug: "bvi-physiol", types: "Monofocal, enhanced monofocal, trifocal and trifocal-toric", material: "Hydrophilic or hydrophobic acrylic, depending on model", features: "Diffractive trifocal optics, enhanced intermediate designs and toric availability", benefits: "Near-to-distance vision options, improved intermediate range and reduced spectacle dependence",
    brands: [
      brand("FineVision POD F", "finevision-pod-f", "Trifocal", "Diffractive trifocal optic", "Useful near, intermediate and distance vision"),
      brand("FineVision HP", "finevision-hp", "Trifocal", "Hydrophobic trifocal platform", "Broad visual range with reduced spectacle dependence"),
      brand("ISOPURE", "isopure", "Enhanced monofocal", "Refractive enhanced-depth optic", "Distance clarity with useful intermediate vision"),
      brand("MicroPure", "micropure", "Monofocal", "Aspheric micro-incision lens platform", "Distance-focused vision through a compact delivery system"),
    ],
  },
  {
    name: "SIFI", slug: "sifi", types: "EDOF, progressive EDOF and toric EDOF", material: "Hydrophilic acrylic with hydrophobic surface", features: "Wavefront-engineered, non-diffractive extended-depth optics", benefits: "Extended vision range with an emphasis on contrast and fewer dysphotopsias than some diffractive designs",
    brands: [
      brand("Mini WELL", "mini-well", "EDOF", "Wavefront-engineered non-diffractive optic", "Extended distance-to-intermediate vision with an emphasis on contrast"),
      brand("Mini WELL PROXA", "mini-well-proxa", "Progressive EDOF", "Progressive extended-range optic", "A wider functional range including more useful near vision"),
      brand("Mini WELL Toric", "mini-well-toric", "Toric EDOF", "Extended-depth optic with cylinder correction", "Extended-range vision plus astigmatism correction"),
    ],
  },
  {
    name: "Aurolab", slug: "aurolab", types: "Monofocal, enhanced-vision and toric", material: "Hydrophobic or hydrophilic acrylic and PMMA, depending on model", features: "Aspheric, foldable and rigid lens options with locally manufactured platforms", benefits: "Accessible choices for standard cataract surgery, small-incision implantation and astigmatism correction",
    brands: [
      brand("Aurovue", "aurovue", "Monofocal", "Aspheric foldable hydrophobic acrylic optic", "Accessible distance-focused vision through a small incision"),
      brand("Auroflex", "auroflex", "Monofocal", "Foldable acrylic lens platform", "Practical small-incision cataract correction"),
      brand("Aurovue EV", "aurovue-ev", "Enhanced-vision monofocal", "Enhanced optic profile for intermediate function", "Distance clarity with more useful intermediate vision"),
      brand("Aurovue Toric", "aurovue-toric", "Toric", "Astigmatism-correcting foldable optic", "Improved distance vision for suitable astigmatic eyes"),
    ],
  },
  {
    name: "Appasamy Associates", slug: "appasamy-associates", types: "Monofocal, multifocal and toric models", material: "Hydrophobic or hydrophilic acrylic and PMMA, depending on model", features: "Indian-manufactured foldable, aspheric and specialty optic options", benefits: "Broad power availability and cost-conscious choices across standard and premium categories",
    brands: [
      brand("Appalens", "appalens", "Monofocal, multifocal and specialty models", "Indian-manufactured range with foldable and rigid options", "Broad, cost-conscious choices across common cataract requirements"),
      brand("SupraPhob", "supraphob", "Hydrophobic acrylic lens family", "Foldable hydrophobic acrylic platform with aspheric options", "Small-incision implantation and distance-focused visual correction"),
    ],
  },
];

export const iolManufacturerMap = Object.fromEntries(iolManufacturers.map((item) => [item.slug, item]));
export const iolBrandList = iolManufacturers.flatMap((manufacturer) =>
  manufacturer.brands.map((item) => ({ ...item, manufacturer })),
);
export const iolBrandMap = Object.fromEntries(iolBrandList.map((item) => [item.slug, item]));