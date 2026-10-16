import lensxImage from "@/assets/flacs/lensx.webp.asset.json";
import catalysImage from "@/assets/flacs/catalys.webp.asset.json";
import z8Image from "@/assets/flacs/femto-ldv-z8.webp.asset.json";
import z8NeoImage from "@/assets/flacs/femto-z8-neo.webp.asset.json";
import victusImage from "@/assets/flacs/victus.webp.asset.json";
import lensarImage from "@/assets/flacs/lensar-laser-system.webp.asset.json";
import allyImage from "@/assets/flacs/ally.webp.asset.json";

export type FlacsSource = { label: string; url: string };
export type FlacsSystemImage = { url: string; alt: string; source: FlacsSource };
export type FlacsCompany = { slug: string; name: string; description: string; sources: FlacsSource[] };
export type FlacsTechnology = { slug: string; name: string; summary: string; features: string[]; benefits: string[]; limitations: string[] };
export type FlacsSystem = {
  slug: string; name: string; company: string; generation: string; summary: string;
  image?: FlacsSystemImage;
  technologies: string[]; imaging: string; docking: string; energy: string;
  steps: string; workflow: string; astigmatism: string;
  features: string[]; benefits: string[]; limitations: string[]; sources: FlacsSource[];
};

export const flacsEvidence: FlacsSource = {
  label: "Cochrane systematic review: laser-assisted versus standard ultrasound cataract surgery (2023)",
  url: "https://www.cochrane.org/evidence/CD010735_laser-assisted-cataract-surgery-versus-standard-ultrasound-phacoemulsification-cataract-surgery",
};
export const flacsEvidenceSummary = "A 2023 Cochrane review found probably no clinically important differences between FLACS and standard phacoemulsification in complications, visual acuity or quality of life. FLACS was more expensive. Technical features and potential workflow benefits are not proof of better vision, greater safety or faster recovery for an individual patient.";
export const flacsAvailability = "This directory covers seven documented models across five manufacturers, including earlier-generation systems; it is not a complete global regulatory register. India availability, installed equipment, enabled software, local approvals and charges have not been independently verified. Confirm the exact model and current instructions for use with the treating provider.";

export const flacsCompanies: FlacsCompany[] = [
  { slug: "alcon", name: "Alcon", description: "Alcon supplies the LenSx femtosecond laser and associated cataract planning technologies. LENSAR is listed separately: the proposed Alcon–LENSAR merger was terminated in March 2026.", sources: [{ label: "Alcon LenSx product and safety information", url: "https://www.myalcon.com/professional/cataract-surgery/surgical-equipment/lensx-laser-system/" }, { label: "Alcon–LENSAR merger termination, 16 March 2026", url: "https://www.alcon.com/media-release/alcon-and-lensar-inc-agree-terminate-merger-agreement/" }] },
  { slug: "johnson-johnson-vision", name: "Johnson & Johnson Vision", description: "Johnson & Johnson Vision documents the CATALYS Precision Laser System for image-guided laser steps in cataract surgery. This surgical laser is distinct from the company's TECNIS intraocular lens families.", sources: [{ label: "CATALYS product, indications and safety information", url: "https://www.jnjvisionpro.com/en-us/products/catalys-precision-laser-system/" }] },
  { slug: "ziemer", name: "Ziemer Ophthalmic Systems", description: "Ziemer Ophthalmic Systems AG documents FEMTO LDV Z8 and FEMTO Z8 NEO. These mobile, multipurpose systems use the manufacturer's low-energy laser concept; cataract and refractive applications depend on the installed configuration.", sources: [{ label: "Ziemer FEMTO Z8 NEO", url: "https://www.ziemergroup.com/en/products/laser-systems/femto-z8-neo/" }, { label: "Ziemer FEMTO LDV Z8", url: "https://www.ziemergroup.com/en/products/laser-systems/femto-ldv-z8/" }] },
  { slug: "bausch-lomb-technolas", name: "Bausch + Lomb / Technolas", description: "The VICTUS platform is manufactured by Technolas Perfect Vision GmbH, a Bausch + Lomb company. It is a multipurpose workstation with cataract and corneal applications subject to the applicable software and local indications.", sources: [{ label: "VICTUS product information", url: "https://www.bauschsurgical.com/refractive/victus" }, { label: "VICTUS 3.3 user manual", url: "https://pi.bausch.com/globalassets/pdf/Downloads/ECP/Surgical/REF-VCT-0148-Victus-3-3-User-Manual.pdf" }] },
  { slug: "lensar", name: "LENSAR", description: "LENSAR, Inc. documents the original LENSAR Laser System and the newer ALLY Adaptive Cataract Treatment System. Its proposed acquisition by Alcon was terminated in March 2026; these systems are not attributed to Alcon in this directory.", sources: [{ label: "ALLY system", url: "https://lensar.com/the-ally-system/" }, { label: "Original LENSAR system brochure", url: "https://lls.lensar.com/wp-content/uploads/2021/07/LENSAR-Brochure.pdf" }, { label: "Merger termination announcement", url: "https://www.alcon.com/media-release/alcon-and-lensar-inc-agree-terminate-merger-agreement/" }] },
];

export const flacsTechnologies: FlacsTechnology[] = [
  { slug: "oct-guided", name: "OCT-guided FLACS", summary: "Optical coherence tomography maps corneal and lens structures so the surgeon can review laser treatment boundaries. OCT is an imaging method, not a separate cataract-removal operation.", features: ["Cross-sectional or volume images of the anterior eye", "Anatomical surface mapping and treatment review", "Different scanning methods and software across platforms"], benefits: ["Supports identification of capsule position and treatment depth", "Allows the surgeon to review planned laser boundaries against eye anatomy"], limitations: ["Image quality can be affected by opacity, movement and docking", "Automatic segmentation requires surgeon review; it does not eliminate errors"] },
  { slug: "three-dimensional-reconstruction", name: "3D reconstruction & adaptive planning", summary: "LENSAR platforms use camera-based three-dimensional reconstruction, rather than describing their imaging as OCT. Density-informed planning can guide lens fragmentation patterns.", features: ["Scheimpflug-based anterior-segment reconstruction", "Cataract density and nucleus-position assessment", "Software-supported fragmentation and astigmatism planning"], benefits: ["Provides a three-dimensional map for surgeon-reviewed planning", "Can tailor fragmentation patterns to the measured lens"], limitations: ["Imaging and automated categorisation are not autonomous medical decisions", "Compatibility and functions differ by software generation"] },
  { slug: "low-energy", name: "Low-energy, high-repetition FLACS", summary: "Ziemer's low-energy concept uses nanojoule-range pulses, small focal spots and a high repetition rate. It is a laser-delivery design, not a different diagnosis or a guarantee of less tissue injury.", features: ["Nanojoule-range pulse energy", "Closely spaced, overlapping laser spots", "High pulse repetition with a mobile handpiece"], benefits: ["Designed for closely spaced tissue dissection", "Offers another technical approach to capsulotomy and lens fragmentation"], limitations: ["Pulse energy alone cannot establish clinical safety or superiority", "Cut quality depends on settings, anatomy, docking and operator training"] },
  { slug: "liquid-interface", name: "Liquid-interface docking", summary: "A suction interface stabilises the eye while liquid provides optical coupling for laser treatment. CATALYS and Ziemer cataract configurations document liquid interfaces; interfaces are not interchangeable across systems.", features: ["Liquid optical coupling during cataract treatment", "Suction-supported eye stabilisation", "Device-specific fitting and checks before treatment"], benefits: ["Designed to limit direct corneal flattening during docking", "Provides optical access for imaging and laser delivery"], limitations: ["Suction, pressure changes, bubbles and loss of docking remain possible", "Eye anatomy and the ability to cooperate can affect suitability"] },
  { slug: "multipurpose", name: "Multipurpose femtosecond platforms", summary: "Some platforms support both cataract steps and separate refractive or therapeutic corneal applications. LASIK-only and lenticule-only lasers are not included as FLACS systems.", features: ["Multiple applications on one platform where authorised", "Procedure-specific interfaces and software modules", "Separate planning and indications for each treatment"], benefits: ["Can consolidate equipment needs for a provider", "Supports several workflows without changing the purpose of cataract surgery"], limitations: ["Not all modules are installed or locally authorised", "Refractive capability does not improve cataract outcomes by itself"] },
];

export const flacsSystems: FlacsSystem[] = [
  {
    slug: "lensx", name: "LenSx", company: "alcon", generation: "Documented platform; OnAxis features vary by configuration",
    image: { url: lensxImage.url, alt: "Alcon LenSx femtosecond laser console with surgical planning screens and patient interface", source: { label: "Alcon clinical science compendium", url: "https://us.alconscience.com/sites/g/files/rbvwei1736/files/pdf/LenSx-Laser_p-US-LSX-2000012.pdf" } },
    summary: "Alcon's LenSx uses OCT-guided planning for selected cataract steps and a SoftFit patient interface. OnAxis-equipped configurations add capsular toric reference marking.",
    technologies: ["oct-guided", "multipurpose"], imaging: "OCT-guided anatomical planning", docking: "SoftFit interface with hydrogel insert", energy: "Femtosecond pulses; treatment settings are model-specific",
    steps: "Capsulotomy, lens fragmentation, corneal / arcuate incisions", workflow: "Console-based workflow; planning connectivity depends on configuration", astigmatism: "OnAxis capsular toric marks and LaserArcs planning where enabled",
    features: ["OCT-guided treatment planning and surgeon-reviewed boundaries", "SoftFit hydrogel insert in the patient interface", "Selectable lens fragmentation patterns", "OnAxis toric reference marking and image-guidance connectivity where enabled"],
    benefits: ["Automates the planned capsule opening and lens-prefragmentation steps", "Provides reference marks to support toric IOL alignment on compatible configurations", "Allows fragmentation patterns to be chosen for the surgeon's removal technique"],
    limitations: ["Poor pupil dilation, light-blocking corneal opacity or lens instability can preclude planned treatment", "Suction and interface docking introduce additional procedural steps and risks", "Image-guidance integration and OnAxis availability must be confirmed for the installed system"],
    sources: flacsCompanies[0].sources.slice(0, 1),
  },
  {
    slug: "catalys", name: "CATALYS Precision Laser System", company: "johnson-johnson-vision", generation: "Documented CATALYS platform; software version must be confirmed",
    image: { url: catalysImage.url, alt: "Johnson & Johnson Vision CATALYS Precision Laser System console, without patient bed", source: flacsCompanies[1].sources[0] },
    summary: "CATALYS combines three-dimensional OCT imaging with Liquid Optics docking for surgeon-reviewed laser treatment of the cornea and natural lens.",
    technologies: ["oct-guided", "liquid-interface"], imaging: "3D OCT with anatomical surface mapping", docking: "Liquid Optics interface", energy: "Femtosecond pulses; settings depend on treatment",
    steps: "Capsulotomy, lens fragmentation, corneal / arcuate incisions", workflow: "Console and patient-bed workflow; centre layout varies", astigmatism: "Planned corneal arc incisions; confirm installed software functions",
    features: ["Three-dimensional OCT identification of anatomical surfaces", "Liquid Optics interface using sterile saline during docking", "Surgeon review of treatment boundaries and safety margins", "Capsulotomy, fragmentation and corneal arc-cut planning"],
    benefits: ["Supports treatment planning based on imaged eye anatomy", "Liquid coupling is designed to avoid direct corneal flattening by the optical lens", "Automates selected laser cuts before surgeon-controlled lens removal"],
    limitations: ["Air bubbles, poor optical coupling or incorrect surface fits require correction before treatment", "Manufacturer information describes restrictions related to corneal disease, pupil size and unstable lenses", "The manufacturer's safety information notes limited evaluation of cataracts above LOCS III grade 4"],
    sources: flacsCompanies[1].sources,
  },
  {
    slug: "femto-ldv-z8", name: "FEMTO LDV Z8", company: "ziemer", generation: "Earlier Z8 generation; manufacturer page remains available",
    image: { url: z8Image.url, alt: "Ziemer FEMTO LDV Z8 mobile laser platform with monitor and articulated handpiece", source: flacsCompanies[2].sources[1] },
    summary: "FEMTO LDV Z8 is Ziemer's mobile, low-energy femtosecond platform with intra-operative OCT and configurable cataract, refractive and therapeutic applications.",
    technologies: ["oct-guided", "low-energy", "liquid-interface", "multipurpose"], imaging: "Intra-operative OCT with surface mapping", docking: "Liquid cataract interface and mobile handpiece", energy: "Low-energy concept; high repetition and overlapping spots",
    steps: "Capsulotomy, lens fragmentation, corneal incisions with cataract module", workflow: "Mobile platform; laser can be brought to the operating table", astigmatism: "Corneal incision planning depends on cataract configuration",
    features: ["Intra-operative OCT imaging and surface detection", "Mobile laser with a handpiece for use at the operating table", "Low pulse-energy design with overlapping focal spots", "Cataract applications alongside separate refractive / therapeutic modules"],
    benefits: ["Can support laser and subsequent surgery without a separate patient transfer when the room is configured appropriately", "Offers imaging during planning and treatment", "Provides multiple applications within a configurable platform"],
    limitations: ["Earlier-generation documentation does not establish current supply or local service support", "Cataract applications require the appropriate installed modules and interface", "Low-energy branding is not evidence of universally better clinical outcomes"],
    sources: [{ label: "FEMTO LDV Z8 manufacturer information", url: "https://www.ziemergroup.com/en/products/laser-systems/femto-ldv-z8/" }, { label: "Z8 manufacturer brochure", url: "https://www.ziemergroup.com/media/download/femto_ldv_z8_brochure.pdf" }],
  },
  {
    slug: "femto-z8-neo", name: "FEMTO Z8 NEO", company: "ziemer", generation: "Newer Z8 NEO generation",
    image: { url: z8NeoImage.url, alt: "Ziemer FEMTO Z8 NEO mobile femtosecond laser platform", source: flacsCompanies[2].sources[0] },
    summary: "FEMTO Z8 NEO develops Ziemer's mobile low-energy platform with updated OCT, TopView imaging and a slim handpiece. Its cataract configuration is distinct from separate refractive modules.",
    technologies: ["oct-guided", "low-energy", "liquid-interface", "multipurpose"], imaging: "Updated intra-operative OCT and TopView imaging", docking: "SLIM handpiece / interface; cataract liquid configuration", energy: "Nanojoule-range pulses with high repetition",
    steps: "Capsulotomy, lens fragmentation, corneal incisions with cataract module", workflow: "Mobile operating-room platform with slim handpiece", astigmatism: "Model and application-specific corneal planning",
    features: ["Updated intra-operative OCT and TopView imaging", "SLIM handpiece and patient interface", "Nanojoule-range low-energy laser concept", "Laser monitoring and updated graphical user interface"],
    benefits: ["Manufacturer-designed imaging updates support anatomical detection and planning", "The slim handpiece provides a different docking form factor", "A mobile operating-room configuration can avoid moving the patient between laser and surgical stations"],
    limitations: ["Manufacturer workflow benefits do not establish faster recovery or safer surgery", "Available cataract, refractive and therapeutic functions depend on modules and local indications", "Docking, image review and operator training remain necessary"],
    sources: [{ label: "FEMTO Z8 NEO manufacturer information", url: "https://www.ziemergroup.com/en/products/laser-systems/femto-z8-neo/" }, { label: "Z8 NEO manufacturer brochure", url: "https://www.ziemergroup.com/media/download/femto_z8_neo_brochure_en.pdf" }],
  },
  {
    slug: "victus", name: "VICTUS", company: "bausch-lomb-technolas", generation: "Third-generation / 3.3 documentation; verify installed version",
    image: { url: victusImage.url, alt: "Bausch + Lomb Technolas VICTUS femtosecond laser workstation with patient bed and monitors", source: { label: "Bausch + Lomb Surgical Europe", url: "https://bauschsurgical.eu/products/cataract/victus-femtosecond-laser-platform/" } },
    summary: "VICTUS is a Technolas / Bausch + Lomb multipurpose femtosecond workstation with swept-source OCT and a curved patient interface.",
    technologies: ["oct-guided", "multipurpose"], imaging: "Swept-source OCT", docking: "Curved patient interface with pressure monitoring", energy: "Femtosecond pulses with procedure-specific settings",
    steps: "Capsulotomy, lens fragmentation and corneal / arcuate cuts per indications", workflow: "Multipurpose workstation for cataract and corneal applications", astigmatism: "Arcuate incision planning where indicated and enabled",
    features: ["Swept-source OCT for anterior-segment imaging", "Curved docking interface with pressure monitoring", "Several lens fragmentation patterns", "Separate cataract and LASIK-flap applications where authorised"],
    benefits: ["Imaging supports review of planned tissue boundaries", "Pressure monitoring provides docking feedback to the operator", "A multipurpose configuration can support different surgical workflows"],
    limitations: ["Check cataract-specific local indications rather than assuming every refractive capability applies", "The centre should confirm the exact hardware, interface and software generation", "Pressure monitoring does not remove suction-related or surgical risks"],
    sources: flacsCompanies[3].sources,
  },
  {
    slug: "lensar-laser-system", name: "LENSAR Laser System", company: "lensar", generation: "Earlier-generation LENSAR / Streamline platform",
    image: { url: lensarImage.url, alt: "Original LENSAR Laser System console with imaging screens and patient interface arm", source: { label: "LENSAR original system", url: "https://lls.lensar.com/" } },
    summary: "The original LENSAR platform uses Augmented Reality three-dimensional eye reconstruction and Streamline planning features. It is distinguished here from the newer ALLY platform.",
    technologies: ["three-dimensional-reconstruction"], imaging: "Scheimpflug-based Augmented Reality 3D reconstruction", docking: "Non-applanating patient-interface design", energy: "Femtosecond laser; density-informed fragmentation planning",
    steps: "Capsulotomy, lens fragmentation and corneal / arcuate incisions", workflow: "Earlier-generation laser station; Streamline functions vary", astigmatism: "IntelliAxis / Streamline functions depend on software version",
    features: ["Camera-based three-dimensional reconstruction of the anterior eye", "Cataract density-informed fragmentation planning", "Streamline software features where installed", "Toric reference marking on compatible IntelliAxis configurations"],
    benefits: ["Supports fragmentation planning matched to the imaged lens", "Provides a digital reference for surgeon-reviewed astigmatism planning", "Automates selected cataract cuts while the surgeon completes removal and implantation"],
    limitations: ["Earlier-generation status does not establish whether a centre has current service or consumable support", "IntelliAxis and diagnostic-device integration depend on the installed software", "Augmented Reality refers to imaging reconstruction, not an autonomous surgeon"],
    sources: [{ label: "Original LENSAR manufacturer brochure", url: "https://lls.lensar.com/wp-content/uploads/2021/07/LENSAR-Brochure.pdf" }],
  },
  {
    slug: "ally", name: "ALLY Adaptive Cataract Treatment System", company: "lensar", generation: "Newer ALLY generation; FDA clearance documented in 2022",
    image: { url: allyImage.url, alt: "LENSAR ALLY Adaptive Cataract Treatment System with monitors, interface arm and foot control", source: { label: "LENSAR ALLY manufacturer archive", url: "https://lls.lensar.com/technology/ally-adaptive-cataract-treatment-system" } },
    summary: "LENSAR's ALLY combines three-dimensional reconstruction with adaptive cataract planning in an operating-room-oriented design. The surgeon remains responsible for every treatment decision.",
    technologies: ["three-dimensional-reconstruction"], imaging: "3D reconstruction with adaptive cataract-density planning", docking: "Device-specific non-applanating patient interface", energy: "Femtosecond laser with tissue-specific fragmentation planning",
    steps: "Capsulotomy, lens fragmentation and corneal / arcuate incisions", workflow: "Compact platform designed for a sterile single-room workflow", astigmatism: "IntelliAxis reference marking and diagnostic-data planning where enabled",
    features: ["Adaptive cataract-density and nucleus-position planning", "Three-dimensional eye reconstruction", "IntelliAxis toric alignment reference features", "Operating-room-oriented footprint and workflow"],
    benefits: ["Supports surgeon-reviewed fragmentation patterns based on the measured cataract", "Provides digital astigmatism reference information on compatible configurations", "Designed to place the laser stage within a single-room surgical workflow"],
    limitations: ["A single-room design does not mean the laser replaces ultrasound removal or IOL implantation", "Automated planning and the term robotic do not mean autonomous surgery", "US clearance is not proof of Indian approval, installation or insurance coverage"],
    sources: [{ label: "ALLY manufacturer system information", url: "https://lensar.com/the-ally-system/" }, { label: "ALLY FDA clearance documentation (2022)", url: "https://www.accessdata.fda.gov/cdrh_docs/pdf22/K220259.pdf" }],
  },
];

export function findFlacsSystem(slug: string) { return flacsSystems.find(system => system.slug === slug); }
export function findFlacsCompany(slug: string) { return flacsCompanies.find(company => company.slug === slug); }
export function findFlacsTechnology(slug: string) { return flacsTechnologies.find(technology => technology.slug === slug); }
export function filterFlacsSystems(query: string, company = "all", technology = "all") {
  const search = query.trim().toLowerCase();
  return flacsSystems.filter(system => (company === "all" || system.company === company) && (technology === "all" || system.technologies.includes(technology)) && (!search || [system.name, findFlacsCompany(system.company)?.name, system.imaging, system.docking, system.summary].join(" ").toLowerCase().includes(search)));
}