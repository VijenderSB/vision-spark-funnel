import { describe, expect, it } from "vitest";
import { clientIp } from "./client-ip";
import { createRateLimiter } from "./rate-limit";
import { hasLinkOrMarkup } from "./spam";
import { buildCsp } from "./csp";
import { leadEnquirySchema } from "@/lib/lead-enquiry-schema";

describe("clientIp", () => {
  it("ignores a spoofed left-most X-Forwarded-For entry", () => {
    const h = new Headers({ "x-forwarded-for": "1.2.3.4, 49.36.10.20, 10.0.0.5" });
    expect(clientIp(h)).toBe("49.36.10.20");
  });
  it("falls back to x-real-ip", () => {
    expect(clientIp(new Headers({ "x-real-ip": "49.36.10.20" }))).toBe("49.36.10.20");
  });
});

describe("rate limiter", () => {
  it("blocks after the limit and resets after the window", () => {
    const allow = createRateLimiter(2, 1000);
    expect([allow("a", 0), allow("a", 1), allow("a", 2)]).toEqual([true, true, false]);
    expect(allow("b", 2)).toBe(true);
    expect(allow("a", 1001)).toBe(true);
  });
});

describe("spam filter", () => {
  it.each(["visit www.spam.com", "http://x.y", "buy at cheap.xyz", "<script>", "mail me a@b.com", "[url=x]"])("flags %s", (t) =>
    expect(hasLinkOrMarkup(t)).toBe(true));
  it.each(["Blurred vision in left eye", "Lajpat Nagar, Delhi", "St. Thomas Mount", "Dr. Sharma said cataract"])("allows %s", (t) =>
    expect(hasLinkOrMarkup(t)).toBe(false));
  it("rejects a lead message with a link", () => {
    const r = leadEnquirySchema.safeParse({ name: "Ravi Kumar", mobile: "9876543210", city: "Delhi", topic: "General question", message: "see www.spam.com", sourcePath: "/", website: "", startedAt: 1 });
    expect(r.success).toBe(false);
  });
});

describe("CSP", () => {
  it("uses the nonce and blocks inline handlers", () => {
    const csp = buildCsp("abc");
    expect(csp).toContain("'nonce-abc' 'strict-dynamic'");
    expect(csp).toContain("script-src-attr 'none'");
    expect(buildCsp()).not.toContain("unsafe-inline' https:");
  });
});
