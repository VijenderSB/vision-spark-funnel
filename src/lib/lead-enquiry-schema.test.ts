import { describe, expect, it } from "vitest";
import { leadEnquirySchema } from "./lead-enquiry-schema";

const screening = { name: "Test Screening", age: 65, mobile: "9876543210", city: "Not provided", topic: "Appointment callback", message: "I want to have book for Cataract Screening", sourcePath: "/", website: "", startedAt: 1, kind: "screening" };

describe("screening enquiry validation", () => {
  it("accepts name, age, mobile and screening message without collecting city", () => {
    expect(leadEnquirySchema.parse(screening).age).toBe(65);
  });
  it("requires age for screening requests", () => {
    expect(leadEnquirySchema.safeParse({ ...screening, age: undefined }).success).toBe(false);
  });
  it("rejects fractional and out-of-range ages", () => {
    for (const age of [0, 121, 65.5]) expect(leadEnquirySchema.safeParse({ ...screening, age }).success).toBe(false);
  });
  it("requires a name", () => {
    expect(leadEnquirySchema.safeParse({ ...screening, name: " " }).success).toBe(false);
  });
  it("rejects invalid mobile numbers", () => {
    expect(leadEnquirySchema.safeParse({ ...screening, mobile: "123" }).success).toBe(false);
  });
  it("preserves existing enquiries without age", () => {
    expect(leadEnquirySchema.safeParse({ ...screening, kind: undefined, age: undefined }).success).toBe(true);
  });
});