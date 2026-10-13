import { describe, expect, it } from "vitest";
import { flacsCompanies, flacsSystems, flacsTechnologies, filterFlacsSystems } from "./flacs-catalogue";

describe("FLACS comparison directory", () => {
  it("lists every documented model exactly once in the unfiltered comparison", () => {
    expect(filterFlacsSystems("").map(system => system.slug)).toEqual(["lensx", "catalys", "femto-ldv-z8", "femto-z8-neo", "victus", "lensar-laser-system", "ally"]);
    expect(new Set(flacsSystems.map(system => system.slug)).size).toBe(7);
  });
  it("filters by company and preserves the two distinct Ziemer generations", () => {
    expect(filterFlacsSystems("", "ziemer").map(system => system.slug)).toEqual(["femto-ldv-z8", "femto-z8-neo"]);
  });
  it("intersects company and technology filters", () => {
    expect(filterFlacsSystems("", "lensar", "oct-guided")).toEqual([]);
    expect(filterFlacsSystems("", "lensar", "three-dimensional-reconstruction").map(system => system.slug)).toEqual(["lensar-laser-system", "ally"]);
  });
  it("matches model names case-insensitively and handles empty results", () => {
    expect(filterFlacsSystems("  CATALYS  ").map(system => system.slug)).toEqual(["catalys"]);
    expect(filterFlacsSystems("nonexistent model")).toEqual([]);
  });
  it("gives every system a company, technology category, benefits, limitations and source", () => {
    for (const system of flacsSystems) {
      expect(flacsCompanies.some(company => company.slug === system.company)).toBe(true);
      expect(system.technologies.every(slug => flacsTechnologies.some(technology => technology.slug === slug))).toBe(true);
      expect(system.benefits.length).toBeGreaterThan(0);
      expect(system.limitations.length).toBeGreaterThan(0);
      expect(system.sources.every(source => source.url.startsWith("https://"))).toBe(true);
    }
  });
});