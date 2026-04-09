import { z } from "zod";

export const onboardingSchema = z.object({
  age: z.coerce.number().min(14).max(90),
  gender: z.preprocess(
    (v) => (v === "" || v == null ? undefined : v),
    z.enum(["MALE", "FEMALE", "DIVERSE", "PREFER_NOT_SAY"]).optional(),
  ),
  heightCm: z.coerce.number().min(120).max(230),
  weightKg: z.coerce.number().min(35).max(250),
  trainingLevel: z.enum([
    "BEGINNER",
    "LIGHT_INTERMEDIATE",
    "INTERMEDIATE",
    "ADVANCED",
  ]),
  primaryGoal: z.enum([
    "MUSCLE_GAIN",
    "FAT_LOSS",
    "GENERAL_FITNESS",
    "MOBILITY",
    "BACK_NECK_HEALTH",
    "ENDURANCE",
    "MIXED",
  ]),
  trainingLocation: z.enum(["HOME", "GYM", "BOTH"]),
  availableMinutes: z.coerce.number().min(10).max(180),
  sessionsPerWeek: z.coerce.number().min(1).max(7),
  focusAreas: z.string().optional(),
  problemAreas: z.string().optional(),
  injuries: z.string().optional(),
  workoutSplitPreference: z.enum([
    "FULL_BODY",
    "UPPER_LOWER",
    "PUSH_PULL_LEGS",
    "MOBILITY",
    "CARDIO_STRENGTH",
  ]),
  intensityPreference: z.enum(["LOW", "MODERATE", "HIGH"]),
  sleepEnergyStressNote: z.string().optional(),
  painZones: z.array(z.string()).default([]),
  equipmentTags: z.array(z.string()).default([]),
  equipmentFreeText: z.string().optional(),
});
