import { describe, expect, it } from "vitest";
import { filterCareProviders, filterCareSurgeons, type CareProvider } from "./care-filter";
import { careProviders } from "./care-catalogue";

const source = { label: "Official source", url: "https://example.org/provider" };
const records: CareProvider[] = [
  { id: "delhi", name: "Delhi Eye Clinic", branch: "Central", city: "Delhi", kind: "Eye clinic", location: "Central Delhi", source, technologies: [{ id: "phaco", scope: "branch", source }], surgeons: [{ name: "Dr. Sample A", focus: "Cataract", scope: "branch", source }] },
  { id: "chennai", name: "Chennai Eye Hospital", branch: "Alwarpet", city: "Chennai", kind: "Eye hospital", location: "Alwarpet", source, technologies: [{ id: "flacs", scope: "provider", source }], surgeons: [{ name: "Dr. Sample B", focus: "Cataract", scope: "branch", source }, { name: "Dr. Sample C", focus: "Cornea", scope: "provider", source }] },
  { id: "unverified", name: "Other Eye Hospital", branch: "North", city: "Delhi", kind: "Eye hospital", location: "North Delhi", source, technologies: [], surgeons: [] },
];

describe("FIND CARE search rules", () => {
  it("keeps all live listings uniquely identified with official location, technique and surgeon sources", () => {
    expect(new Set(careProviders.map(provider => provider.id)).size).toBe(careProviders.length);
    for (const provider of careProviders) {
      expect(provider.city.length).toBeGreaterThan(0);
      expect(provider.source.url).toMatch(/^https:\/\//);
      for (const item of [...provider.technologies, ...provider.surgeons]) {
        expect(item.source.url).toMatch(/^https:\/\//);
        expect(["branch", "provider"]).toContain(item.scope);
      }
    }
  });
  it("filters by city without including other cities", () => {
    expect(filterCareProviders(records, "", "Delhi").map(record => record.id)).toEqual(["delhi", "unverified"]);
  });
  it("intersects technology and city rather than combining unrelated matches", () => {
    expect(filterCareProviders(records, "", "Delhi", "flacs")).toEqual([]);
    expect(filterCareProviders(records, "", "Chennai", "flacs").map(record => record.id)).toEqual(["chennai"]);
  });
  it("does not infer technology for undocumented providers", () => {
    expect(filterCareProviders(records, "", "all", "phaco").map(record => record.id)).toEqual(["delhi"]);
  });
  it("searches names, surgeons and neighbourhoods ignoring case and whitespace", () => {
    expect(filterCareProviders(records, "  ALWARPET  ").map(record => record.id)).toEqual(["chennai"]);
    expect(filterCareProviders(records, "Sample A").map(record => record.id)).toEqual(["delhi"]);
    expect(filterCareProviders(records, "missing person")).toEqual([]);
  });
  it("only returns matching surgeons in surgeon view and preserves provider evidence scope", () => {
    expect(filterCareSurgeons(records, "Sample B").map(surgeon => surgeon.name)).toEqual(["Dr. Sample B"]);
    expect(filterCareSurgeons(records, "Sample B", "Delhi")).toEqual([]);
    expect(filterCareProviders(records, "", "Chennai", "flacs")[0]?.technologies[0]?.scope).toBe("provider");
  });
});