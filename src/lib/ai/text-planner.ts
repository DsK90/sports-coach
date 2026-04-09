import { aiEnabled } from "./config";
import { logAiCall, defaultTextModel } from "./provider";
import type { TextPlanSuggestion, AiPurpose } from "./types";

/**
 * Optional LLM hook for training suggestions. When AI is disabled or keys missing,
 * callers should use the rule-based planner instead.
 */
export async function requestTextPlanSuggestion(opts: {
  userId: string;
  purpose: AiPurpose;
  promptSummary: string;
}): Promise<TextPlanSuggestion | null> {
  if (!aiEnabled()) {
    await logAiCall({
      userId: opts.userId,
      purpose: opts.purpose,
      model: defaultTextModel(),
      success: false,
      errorMessage: "AI disabled",
      meta: { promptSummary: opts.promptSummary },
    });
    return null;
  }
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    await logAiCall({
      userId: opts.userId,
      purpose: opts.purpose,
      model: defaultTextModel(),
      success: false,
      errorMessage: "OPENAI_API_KEY missing",
    });
    return null;
  }
  try {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: defaultTextModel(),
        response_format: { type: "json_object" },
        messages: [
          {
            role: "system",
            content:
              "You output compact JSON only: { \"exerciseSlugs\": string[], \"notes\"?: string }. Slugs must exist in the user catalog.",
          },
          { role: "user", content: opts.promptSummary },
        ],
        temperature: 0.4,
        max_tokens: 400,
      }),
    });
    if (!res.ok) {
      const err = await res.text();
      throw new Error(err);
    }
    const data = (await res.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const raw = data.choices?.[0]?.message?.content;
    const parsed = raw ? (JSON.parse(raw) as TextPlanSuggestion) : null;
    await logAiCall({
      userId: opts.userId,
      purpose: opts.purpose,
      model: defaultTextModel(),
      success: true,
      costEstimate: 0.001,
      meta: { promptSummary: opts.promptSummary },
    });
    return parsed;
  } catch (e) {
    await logAiCall({
      userId: opts.userId,
      purpose: opts.purpose,
      model: defaultTextModel(),
      success: false,
      errorMessage: e instanceof Error ? e.message : "unknown",
    });
    return null;
  }
}
