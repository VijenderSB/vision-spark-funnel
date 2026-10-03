import { describe, expect, it } from "vitest";
import { nationalCities, nationalCityList } from "./national-cities";

describe("legacy CataractRx city pages", () => {
  it("preserves all 97 established city URLs", () => {
    expect(nationalCityList).toHaveLength(97);
  });

  it("preserves legacy duplicate-name slugs as independent URLs", () => {
    expect(nationalCities["bangalore-2"]?.name).toBe("Bangalore");
    expect(nationalCities.bengaluru?.name).toBe("Bengaluru");
    expect(nationalCities.gurgaon?.name).toBe("Gurgaon");
  });
});
