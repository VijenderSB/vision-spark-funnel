import { describe, expect, it } from "vitest";
import { normalizePhone, findPhoneCandidate } from "./phone";
import { detectIntent, detectLang, isUrgent, parseAge, parseLocation, parseName, parseYesNo, parseInsurer } from "./engine";
import { cleanSourcePath, createChatEnquirySchema } from "./schema";

describe("phone", () => {
  it("accepts Indian mobiles in common formats", () => {
    for (const raw of ["9876543210", "+91 98765 43210", "09876543210", "91-9876543210", "+91-98765-43210"]) {
      const r = normalizePhone(raw);
      expect(r.ok && r.value).toBe("9876543210");
    }
  });
  it("rejects invalid Indian numbers", () => {
    for (const raw of ["5876543210", "98765", "987654321", "12345678901", "+91 5876543210"]) expect(normalizePhone(raw).ok).toBe(false);
  });
  it("accepts international numbers with country code", () => {
    const r = normalizePhone("+44 7700 900123");
    expect(r.ok && r.value).toBe("+447700900123");
    expect(normalizePhone("+1 (415) 555-2671").ok).toBe(true);
  });
  it("finds numbers inside sentences", () => {
    expect(findPhoneCandidate("call me on 98765 43210 please")).toBe("98765 43210");
    expect(findPhoneCandidate("my father is 68")).toBeNull();
  });
});

describe("language", () => {
  it("detects Hindi, Hinglish and English", () => {
    expect(detectLang("मोतियाबिंद का खर्च कितना है", "en")).toBe("hi");
    expect(detectLang("operation ka kharcha kitna hai", "en")).toBe("hinglish");
    expect(detectLang("How much does cataract surgery cost?", "en")).toBe("en");
    expect(detectLang("9876543210", "hinglish")).toBe("hinglish");
  });
});

describe("intents", () => {
  it("routes common questions", () => {
    expect(detectIntent("How much does cataract surgery cost?")).toBe("cost");
    expect(detectIntent("operation ka kharcha kitna hai")).toBe("cost");
    expect(detectIntent("Is it covered by CGHS?")).toBe("mediclaim");
    expect(detectIntent("which lens is best")).toBe("lens");
    expect(detectIntent("Do I have cataract?")).toBe("diagnosis");
    expect(detectIntent("mujhe dhundhla dikhta hai")).toBe("blurred");
    expect(detectIntent("I want to talk to a counsellor")).toBe("counsellor");
    expect(detectIntent("मोतियाबिंद का खर्च")).toBe("cost");
  });
  it("flags urgent symptoms", () => {
    for (const t of ["I suddenly lost vision in one eye", "severe eye pain", "seeing flashes and new floaters", "a curtain over my vision", "achanak dikhna band ho gaya", "आँख में तेज़ दर्द"]) {
      expect(isUrgent(t)).toBe(true);
    }
    expect(isUrgent("blurred vision for 6 months")).toBe(false);
  });
});

describe("field parsing", () => {
  it("parses age and groups", () => {
    expect(parseAge("68", false)).toEqual({ age: 68 });
    expect(parseAge("60-69", false)).toEqual({ ageGroup: "60-69" });
    expect(parseAge("my father is 72 years old", true)).toEqual({ age: 72 });
    expect(parseAge("I have 2 eyes", true)).toBeNull();
  });
  it("parses yes/no/not sure in three languages", () => {
    expect(parseYesNo("haan")).toBe("yes");
    expect(parseYesNo("No")).toBe("no");
    expect(parseYesNo("pata nahi")).toBe("not_sure");
    expect(parseYesNo("नहीं")).toBe("no");
    expect(parseYesNo("insurance nahi hai")).toBe("no");
  });
  it("parses insurer, location and name", () => {
    expect(parseInsurer("we have cghs")).toBe("CGHS");
    expect(parseInsurer("Star Health")).toBe("Star Health");
    expect(parseLocation("I am from Noida")).toBe("Noida");
    expect(parseLocation("Lajpat Nagar, Delhi")).toBe("Lajpat Nagar, Delhi");
    expect(parseName("My name is Ramesh Kumar", true)).toBe("Ramesh Kumar");
    expect(parseName("mera naam sunita hai", false)).toBe("Sunita");
    expect(parseName("what is the cost", false)).toBeNull();
  });
});

describe("schema", () => {
  it("requires affirmative consent", () => {
    expect(createChatEnquirySchema.safeParse({ phone: "9876543210", consent: false, topic: "Surgery cost", sourcePath: "/" }).success).toBe(false);
    expect(createChatEnquirySchema.safeParse({ phone: "9876543210", consent: true, topic: "Surgery cost", sourcePath: "/" }).success).toBe(true);
  });
  it("strips query strings from the source page", () => {
    expect(cleanSourcePath("/delhi/saket?utm_source=x&phone=9876543210#top")).toBe("/delhi/saket");
  });
});
