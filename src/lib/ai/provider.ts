import prisma from "@/lib/prisma";
import { aiModelText, aiModelVision } from "./config";
import type { AiPurpose } from "./types";

export async function logAiCall(opts: {
  userId: string;
  purpose: AiPurpose;
  model: string;
  success: boolean;
  errorMessage?: string;
  costEstimate?: number;
  meta?: Record<string, unknown>;
}) {
  await prisma.aIPlanGenerationLog.create({
    data: {
      userId: opts.userId,
      purpose: opts.purpose,
      model: opts.model,
      success: opts.success,
      errorMessage: opts.errorMessage,
      costEstimate: opts.costEstimate,
      meta: opts.meta as object | undefined,
    },
  });
}

export function defaultTextModel() {
  return aiModelText();
}

export function defaultVisionModel() {
  return aiModelVision();
}
