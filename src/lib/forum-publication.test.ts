import { describe, expect, it } from "vitest";
import { canPublishForumPost, forumConsentSchema } from "./forum-publication";

describe("Medical discussion publication", () => {
  it("requires affirmative consent rather than omitted or unchecked consent", () => {
    expect(forumConsentSchema.safeParse(true).success).toBe(true);
    expect(forumConsentSchema.safeParse(false).success).toBe(false);
    expect(forumConsentSchema.safeParse(undefined).success).toBe(false);
  });
  it("email verification alone never publishes a post", () => {
    expect(canPublishForumPost({ status: "published", verified_at: "2026-10-13T04:07:00Z", editorial_approved: false })).toBe(false);
  });
  it("requires editorial approval before public display", () => {
    expect(canPublishForumPost({ status: "published", verified_at: "2026-10-13T04:07:00Z", editorial_approved: true })).toBe(true);
  });
  it("hidden posts stay private even after approval", () => {
    expect(canPublishForumPost({ status: "hidden", verified_at: "2026-10-13T04:07:00Z", editorial_approved: true })).toBe(false);
  });
  it("approval cannot replace email verification", () => {
    expect(canPublishForumPost({ status: "published", verified_at: null, editorial_approved: true })).toBe(false);
  });
});