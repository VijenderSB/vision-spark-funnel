import { createServerFn } from "@tanstack/react-start";
import { askAditiSchema, createChatEnquirySchema, updateChatEnquirySchema } from "@/lib/aditi/schema";

// Server functions used by the Aditi chat widget. Validation happens here (server-side);
// the widget's own checks are only for instant feedback.

export const createAditiEnquiry = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => createChatEnquirySchema.parse(input))
  .handler(async ({ data }) => {
    const { createChatEnquiry } = await import("@/lib/aditi/aditi.server");
    return createChatEnquiry(data);
  });

export const updateAditiEnquiry = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => updateChatEnquirySchema.parse(input))
  .handler(async ({ data }) => {
    const { updateChatEnquiry } = await import("@/lib/aditi/aditi.server");
    await updateChatEnquiry(data);
    return { success: true as const };
  });

export const askAditi = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => askAditiSchema.parse(input))
  .handler(async ({ data }) => {
    const { askAditiAI } = await import("@/lib/aditi/aditi.server");
    return { reply: await askAditiAI(data.message, data.lang) };
  });
