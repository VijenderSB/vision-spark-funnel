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
    name: "Alcon", slug: "alcon", types: "Monofocal, enhanced monofocal, trifocal, EDOF and toric", material: "Hydrophobic acrylic; UV and blue-light filtering options", features: "Aspheric optics, foldable delivery systems, presbyopia-correcting and astigmatism-correcting designs", benefits: "Optical options targeting distance or a broader focus range; results and spectacle needs vary",
    brands: [
      brand("Clareon", "clareon", "Monofocal and premium platforms", "Hydrophobic acrylic platform; confirm exact model and edge design", "Designed to target distance focus; clarity and spectacle needs depend on the eye"),
      brand("AcrySof IQ", "acrysof-iq", "Monofocal", "Aspheric optic designed to reduce spherical aberration", "Designed to target distance focus; results vary"),
      brand("PanOptix", "panoptix", "Trifocal", "Diffractive optic designed for near, intermediate and distance focus", "Reduced spectacle dependence across common daily distances"),
      brand("Vivity", "vivity", "Non-diffractive EDOF", "Wavefront-shaping extended-range optic", "Designed to extend distance-to-intermediate focus; glare and halos remain possible"),
      brand("IQ Toric", "iq-toric", "Toric monofocal", "Cylinder correction with axis alignment marks", "Intended astigmatism correction for suitable eyes with astigmatism"),
    ],
  },
  {
    name: "Johnson & Johnson Vision", slug: "johnson-johnson-vision", types: "Monofocal, enhanced monofocal, EDOF, hybrid multifocal, full-range and toric", material: "Hydrophobic acrylic with UV-filtering chromophore", features: "Aspheric design, chromatic-aberration correction, continuous-range and toric platforms", benefits: "Optical designs targeting distance, intermediate tasks or suitable astigmatism; results vary",
    brands: [
      brand("TECNIS 1-Piece", "tecnis-1-piece", "Monofocal", "Aspheric optic with chromatic-aberration correction", "Designed to target distance focus; results vary"),
      brand("TECNIS Eyhance", "tecnis-eyhance", "Enhanced monofocal", "Continuous power profile for improved intermediate function", "Designed to extend intermediate function; performance depends on model and eye"),
      brand("TECNIS Symfony OptiBlue", "tecnis-symfony-optiblue", "EDOF", "Diffractive extended-range optic with violet-light filtering", "Continuous distance-to-intermediate vision and reduced spectacle use"),
      brand("TECNIS Synergy", "tecnis-synergy", "Hybrid multifocal/EDOF", "Combined technologies for a broad continuous visual range", "Useful near through distance vision for suitable patients"),
      brand("TECNIS Toric II", "tecnis-toric-ii", "Toric monofocal", "Toric optic with axis-alignment features; rotation remains possible", "Intended distance focus in suitable astigmatic eyes"),
      brand("TECNIS PureSee", "tecnis-puresee", "Non-diffractive EDOF", "Purely refractive optic providing extended depth of focus", "Distance and intermediate vision with model-dependent glare and halo risks"),
      brand("TECNIS Odyssey", "tecnis-odyssey", "Full visual range", "Presbyopia-correcting optic designed for continuous vision", "Designed for a broader visual range; glasses may still be needed"),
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
    name: "Bausch + Lomb", slug: "bausch-lomb", types: "Monofocal, enhanced-range, EDOF and toric", material: "Hydrophobic or hydrophilic acrylic, depending on model", features: "Aspheric aberration-neutral optics, model-specific acrylic materials and toric designs", benefits: "Distance-focus and extended-focus designs; optical effects vary by model and eye",
    brands: [
      brand("enVista", "envista", "Monofocal", "Aberration-neutral hydrophobic acrylic optic", "Designed to target distance focus; confirm exact material properties in the model instructions"),
      brand("Akreos AO", "akreos-ao", "Monofocal", "Aberration-neutral aspheric optic", "Consistent optical performance across a range of pupil sizes"),
      brand("LuxSmart", "luxsmart", "EDOF", "Non-diffractive extended-depth design", "Distance and intermediate function with possible glare, halos and near-glasses needs"),
      brand("enVista Toric", "envista-toric", "Toric monofocal", "Astigmatism-correcting aberration-neutral optic", "Intended distance focus for suitable astigmatic eyes"),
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
      brand("Vivinex Impress", "vivinex-impress", "Enhanced monofocal", "Model XY1-EM: aspheric hydrophobic acrylic optic with UV and blue-light filter, 6.0 mm optic, multiSert preloaded injector (2.2 mm recommended incision)", "Designed by HOYA as an enhanced monofocal; it is not marketed as a full EDOF lens, so near-vision expectations should be discussed"),
      brand("Nanex", "nanex", "Monofocal", "Models NY1-SP / NC1-SP: aspheric hydrophobic acrylic optic (NY1-SP adds a blue-light filter), multiSert+ preloaded injector for incisions as small as 1.8 mm", "Distance-focused vision through a very small incision; reading glasses are usually still needed"),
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
    name: "SIFI", slug: "sifi", types: "EDOF, progressive EDOF and toric EDOF", material: "Hydrophilic acrylic with hydrophobic surface", features: "Wavefront-engineered, non-diffractive extended-depth optics", benefits: "Extended vision range with an emphasis on contrast and model-dependent visual disturbances",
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
  {
    name: "Care Group", slug: "care-group", types: "Trifocal, extended-depth and enhanced-range monofocal designs", material: "Hydrophilic or hydrophobic acrylic, depending on model", features: "Indian manufacturer (Vadodara, Gujarat) of TriDiff, Naturo and Magnificent lens families", benefits: "Domestic manufacturer offering several presbyopia-addressing designs; published clinical data is more limited than for larger global brands",
    brands: [
      brand("TriDiff", "tridiff", "Trifocal", "Diffractive trifocal aspheric optic, +3.5 D near and +1.8 D intermediate add, hydrophilic acrylic, 6.0 mm optic, plate haptic; toric version available", "Near, intermediate and distance focus; as with other diffractive trifocals, glare or halos at night can occur"),
      brand("Naturo", "naturo", "Extended depth (marketed as panfocal / continuous range)", "Hydrophilic acrylic, 6.0 mm optic, 12.5 mm length, non-diffractive design without rings (model BYTF)", "Aims at a wider range of vision without diffractive rings; independent published outcome data is limited"),
      brand("Magnificent", "magnificent", "Extended depth (hyper-aspheric)", "Model AS-6A: cast-moulded hydrophobic acrylic with UV and blue-light filter, 6.0 mm optic, C-loop haptic (UHD version also sold)", "Extended distance-to-intermediate range; reading glasses are usually still needed for fine print"),
    ],
  },
  {
    name: "U.K. Implant Manufacturing", slug: "uk-implant", types: "Monofocal, toric and trifocal", material: "Cast-moulded hydrophobic acrylic, natural-yellow blue-filter option", features: "UK-based maker (Dunstable, Bedfordshire) of the Acrivision lens family", benefits: "Aspheric monofocal, toric and trifocal options within one family; confirm Indian availability and model details with the surgeon",
    brands: [
      brand("Acrivision Aspheric", "acrivision-aspheric", "Monofocal", "Cast-moulded hydrophobic aspheric optic with square edge", "Distance-focused vision; reading glasses are usually needed"),
      brand("Acrivision Toric", "acrivision-toric", "Toric", "Hydrophobic natural-yellow (blue-blocking) toric optic with aberration-controlled design", "Distance vision with correction of regular corneal astigmatism"),
      brand("Acrivision TriFocal", "acrivision-trifocal", "Trifocal", "Hydrophobic trifocal optic", "Near, intermediate and distance focus; night glare or halos can occur"),
    ],
  },
];

export const iolManufacturerMap = Object.fromEntries(iolManufacturers.map((item) => [item.slug, item]));
export const iolBrandList = iolManufacturers.flatMap((manufacturer) =>
  manufacturer.brands.map((item) => ({ ...item, manufacturer })),
);
export const iolBrandMap = Object.fromEntries(iolBrandList.map((item) => [item.slug, item]));