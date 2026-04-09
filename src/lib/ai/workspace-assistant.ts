import { aiEnabled } from "./config";
import { defaultTextModel, logAiCall } from "./provider";

/**
 * Kurzantworten für die interne Arbeitsfläche (Projekt-/Trainingsnotizen).
 * Ohne API-Key oder bei AI_ENABLED=false: null.
 */
export async function runWorkspaceAssistant(opts: {
  userId: string;
  userMessage: string;
  notesContext?: string;
}): Promise<string | null> {
  if (!aiEnabled()) {
    await logAiCall({
      userId: opts.userId,
      purpose: "WORKSPACE_ASSISTANT",
      model: defaultTextModel(),
      success: false,
      errorMessage: "AI disabled",
    });
    return null;
  }
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    await logAiCall({
      userId: opts.userId,
      purpose: "WORKSPACE_ASSISTANT",
      model: defaultTextModel(),
      success: false,
      errorMessage: "OPENAI_API_KEY missing",
    });
    return null;
  }

  const system =
    "Du hilfst bei persönlichem Sport-/Projekt-Notizen. Antworte knapp auf Deutsch, strukturiert, ohne Halluzinationen zu Trainingsmedizin. Wenn Kontext aus Notizen mitgegeben wird, beziehe dich darauf.";

  const userContent =
    opts.notesContext && opts.notesContext.trim()
      ? `--- Notizen (Auszug) ---\n${opts.notesContext.slice(0, 12_000)}\n--- Frage ---\n${opts.userMessage}`
      : opts.userMessage;

  try {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: defaultTextModel(),
        messages: [
          { role: "system", content: system },
          { role: "user", content: userContent },
        ],
        temperature: 0.5,
        max_tokens: 1_500,
      }),
    });
    if (!res.ok) {
      const err = await res.text();
      throw new Error(err);
    }
    const data = (await res.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const text = data.choices?.[0]?.message?.content?.trim() ?? null;
    await logAiCall({
      userId: opts.userId,
      purpose: "WORKSPACE_ASSISTANT",
      model: defaultTextModel(),
      success: !!text,
      costEstimate: 0.002,
      meta: { messageLen: opts.userMessage.length },
    });
    return text;
  } catch (e) {
    await logAiCall({
      userId: opts.userId,
      purpose: "WORKSPACE_ASSISTANT",
      model: defaultTextModel(),
      success: false,
      errorMessage: e instanceof Error ? e.message : "unknown",
    });
    return null;
  }
}
