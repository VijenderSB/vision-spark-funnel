import { z } from "zod";

export const forumConsentSchema = z.literal(true, { errorMap: () => ({ message: "Consent is required before submitting." }) });

// Email confirmation and editorial approval are independent publication gates.
export function canPublishForumPost(post: { status: string; verified_at: string | null; editorial_approved: boolean }) {
  return post.status === "published" && post.verified_at !== null && post.editorial_approved === true;
}