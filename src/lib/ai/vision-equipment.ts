import { aiEnabled } from "./config";
import { logAiCall, defaultVisionModel } from "./provider";
import type { VisionEquipmentHit, AiPurpose } from "./types";
import type { EquipmentTag } from "@prisma/client";

/**
 * Vision helper: returns empty array when AI off or misconfigured.
 * Production tuning: map labels → EquipmentTag with confidence thresholds.
 */
export async function inferEquipmentFromImageBase64(opts: {
  userId: string;
  imageBase64: string;
  mimeType: string;
}): Promise<VisionEquipmentHit[]> {
  if (!aiEnabled()) {
    await logAiCall({
      userId: opts.userId,
      purpose: "EQUIPMENT_VISION",
      model: defaultVisionModel(),
      success: false,
      errorMessage: "AI disabled",
    });
    return [];
  }
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    await logAiCall({
      userId: opts.userId,
      purpose: "EQUIPMENT_VISION",
      model: defaultVisionModel(),
      success: false,
      errorMessage: "OPENAI_API_KEY missing",
    });
    return [];
  }
  try {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: defaultVisionModel(),
        messages: [
          {
            role: "user",
            content: [
              {
                type: "text",
                text:
                  'Identify gym equipment. Reply JSON only: { "items": [ { "tag": one of NONE,DUMBBELL,BARBELL,RESISTANCE_BAND,KETTLEBELL,PULLUP_BAR,MACHINES,BENCH,MAT,CABLE,OTHER, confidence 0-1, note?: string } ] }',
              },
              {
                type: "image_url",
                image_url: {
                  url: `data:${opts.mimeType};base64,${opts.imageBase64}`,
                },
              },
            ],
          },
        ],
        max_tokens: 300,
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
    const parsed = raw
      ? (JSON.parse(raw) as {
          items?: { tag: EquipmentTag; confidence: number; note?: string }[];
        })
      : { items: [] };
    const items = (parsed.items ?? []).map((i) => ({
      tag: i.tag,
      confidence: i.confidence,
      note: i.note,
    }));
    await logAiCall({
      userId: opts.userId,
      purpose: "EQUIPMENT_VISION" satisfies AiPurpose,
      model: defaultVisionModel(),
      success: true,
      costEstimate: 0.002,
    });
    return items;
  } catch (e) {
    await logAiCall({
      userId: opts.userId,
      purpose: "EQUIPMENT_VISION",
      model: defaultVisionModel(),
      success: false,
      errorMessage: e instanceof Error ? e.message : "unknown",
    });
    return [];
  }
}
