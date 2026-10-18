import { createOpenAI } from "@ai-sdk/openai";
import { Output, streamText } from "ai";
import { z } from "zod";
import { createLovableAiGatewayRunIdFetch, getLovableAiGatewayRunId } from "./run-id";

const GATEWAY_BASE_URL = "https://ai.gateway.lovable.dev/v1";
const MODEL = "openai/gpt-6-astra";

export const lensGuideOutputSchema = z.object({
  summary: z.string().max(600),
  questions: z.array(z.string().max(300)).min(4).max(10),
  reminder: z.string().max(300),
});

export type LensGuideOutput = z.infer<typeof lensGuideOutputSchema>;

const SYSTEM_PROMPT = `You are an educational assistant on CataractRx, an Indian patient-education website about cataract surgery and intraocular lenses (IOLs).

A visitor has described their vision concerns and surgery questions. Produce a personalised set of discussion prompts they can use during their clinic callback or consultation with an ophthalmologist.

Strict rules:
- Never diagnose, never recommend a specific lens or procedure, never predict outcomes, never state prices.
- Frame everything as questions or topics the patient should raise with their treating ophthalmologist.
- Cover, where relevant to the visitor's text: symptoms and daily-life impact, lens options (monofocal, toric, multifocal, EDOF) and their trade-offs, astigmatism, lifestyle and visual needs, risks and side effects (glare, halos, contrast), recovery and follow-up, other eye conditions, and insurance/cost questions to confirm with the provider.
- Use simple, warm, plain English suitable for Indian patients and families. Avoid jargon; explain any medical term in a few words.
- Keep each question short and speakable.

Return JSON with:
- "summary": one or two sentences reflecting the visitor's concern back factually, without any diagnosis.
- "questions": 6 to 10 discussion questions for the ophthalmologist, personalised to the visitor's text.
- "reminder": one sentence reminding the visitor that only an eye examination can determine suitability.`;

// Simple per-IP cooldown to discourage abuse; in-memory, may reset across instances.
const recentCalls = new Map<string, number>();
const COOLDOWN_MS = 60_000;

export function checkLensGuideCooldown(key: string) {
  const now = Date.now();
  const last = recentCalls.get(key) ?? 0;
  if (now - last < COOLDOWN_MS) return false;
  recentCalls.set(key, now);
  if (recentCalls.size > 5000) {
    for (const [k, ts] of recentCalls) if (now - ts > COOLDOWN_MS * 10) recentCalls.delete(k);
  }
  return true;
}

export async function generateLensGuide(
  request: Request,
  input: { concerns: string; age?: number },
): Promise<LensGuideOutput> {
  const apiKey = process.env.LOVABLE_API_KEY;
  if (!apiKey) throw new Error("AI service is not configured.");

  const runIdFetch = createLovableAiGatewayRunIdFetch(getLovableAiGatewayRunId(request));
  const provider = createOpenAI({
    baseURL: GATEWAY_BASE_URL,
    apiKey,
    headers: { "Lovable-API-Key": apiKey, "X-Lovable-AIG-SDK": "vercel-ai-sdk" },
    fetch: runIdFetch.fetch,
  });

  const userText = `Visitor's description (respond with discussion questions, not advice):\n\n${input.concerns}${
    input.age ? `\n\nVisitor age: ${input.age}` : ""
  }`;

  const result = streamText({
    model: provider.responses(MODEL),
    system: SYSTEM_PROMPT,
    messages: [{ role: "user", content: userText }],
    output: Output.object({ schema: lensGuideOutputSchema }),
    abortSignal: request.signal,
    maxRetries: 0,
    providerOptions: {
      openai: {
        forceReasoning: true,
        reasoningEffort: "low",
        reasoningSummary: "auto",
        store: false,
        include: ["reasoning.encrypted_content"],
      },
    },
  });

  const output = await result.output;
  return lensGuideOutputSchema.parse(output);
}
