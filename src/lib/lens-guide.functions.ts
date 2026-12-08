import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const lensGuideInputSchema = z.object({
  concerns: z
    .string()
    .trim()
    .min(10, "Please describe your concerns in a little more detail (at least 10 characters).")
    .max(1000, "Please keep your description under 1000 characters."),
  age: z.number().int().min(1).max(120).optional(),
});

export const generateLensDiscussionGuide = createServerFn({ method: "POST" })
  .inputValidator(lensGuideInputSchema)
  .handler(async ({ data }) => {
    const { LENS_AI_GUIDE_ENABLED } = await import("@/lib/site-features");
    if (!LENS_AI_GUIDE_ENABLED) throw new Error("The discussion guide is not available.");
    const { getRequest } = await import("@tanstack/react-start/server");
    const request = getRequest();
    const { checkLensGuideCooldown, generateLensGuide } = await import("@/lib/ai/lens-guide.server");
    const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
    const key = forwarded || "unknown";
    if (!checkLensGuideCooldown(key)) {
      throw new Error("Please wait a minute before requesting another guide.");
    }
    try {
      return await generateLensGuide(request, data);
    } catch (error) {
      console.error("Lens guide generation failed", error);
      throw new Error("The discussion guide could not be prepared right now. Please try again shortly.");
    }
  });
