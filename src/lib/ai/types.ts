import type { EquipmentTag } from "@prisma/client";

export type AiPurpose =
  | "INITIAL_PLAN"
  | "PLAN_ADJUST"
  | "EQUIPMENT_VISION"
  | "PROGRESS_SUMMARY"
  | "EXERCISE_HINT"
  | "WORKSPACE_ASSISTANT";

export type TextPlanSuggestion = {
  exerciseSlugs: string[];
  notes?: string;
};

export type VisionEquipmentHit = {
  tag: EquipmentTag;
  confidence: number;
  note?: string;
};
