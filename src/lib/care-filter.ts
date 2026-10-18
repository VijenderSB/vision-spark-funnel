export const careTechnologies = [
  { id: "phaco", name: "Phacoemulsification" },
  { id: "mics", name: "Micro-incision surgery (MICS)" },
  { id: "flacs", name: "Femtosecond laser (FLACS)" },
] as const;

export type CareTechnology = typeof careTechnologies[number]["id"];
export type CareSource = { label: string; url: string };
export type CareProvider = {
  id: string;
  name: string;
  branch: string;
  city: string;
  kind: "Eye hospital" | "Eye clinic" | "Hospital eye department";
  location: string;
  source: CareSource;
  technologies: { id: CareTechnology; scope: "branch" | "provider"; source: CareSource }[];
  surgeons: { name: string; focus: string; scope: "branch" | "provider"; source: CareSource }[];
};

export function filterCareProviders(providers: CareProvider[], query = "", city = "all", technology = "all") {
  const terms = query.trim().toLocaleLowerCase("en-IN").split(/\s+/).filter(Boolean);
  return providers.filter(provider => {
    const searchText = [provider.name, provider.branch, provider.city, provider.location, provider.kind,
      ...provider.surgeons.map(surgeon => surgeon.name),
      ...provider.technologies.map(item => careTechnologies.find(technology => technology.id === item.id)?.name ?? ""),
    ].join(" ").toLocaleLowerCase("en-IN");
    return (city === "all" || provider.city === city)
      && (technology === "all" || provider.technologies.some(item => item.id === technology))
      && terms.every(term => searchText.includes(term));
  });
}

export function filterCareSurgeons(providers: CareProvider[], query = "", city = "all", technology = "all") {
  const terms = query.trim().toLocaleLowerCase("en-IN").split(/\s+/).filter(Boolean);
  return filterCareProviders(providers, "", city, technology).flatMap(provider => provider.surgeons
    .filter(surgeon => {
      const text = [surgeon.name, surgeon.focus, provider.name, provider.branch, provider.city].join(" ").toLocaleLowerCase("en-IN");
      return terms.every(term => text.includes(term));
    }).map(surgeon => ({ ...surgeon, provider })));
}