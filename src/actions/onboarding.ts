"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import { onboardingSchema } from "@/lib/validations/profile";
import { EquipmentTag, PainZone } from "@prisma/client";

const PAIN_VALUES = new Set<string>(Object.values(PainZone));
const EQUIP_VALUES = new Set<string>(Object.values(EquipmentTag));

export async function saveOnboardingAction(
  _prev: unknown,
  formData: FormData,
): Promise<{ ok?: true; error?: string }> {
  const session = await auth();
  if (!session?.user?.id) return { error: "Nicht angemeldet." };

  const painRaw = formData.getAll("painZones");
  const equipRaw = formData.getAll("equipmentTags");

  const parsed = onboardingSchema.safeParse({
    age: formData.get("age"),
    gender: formData.get("gender") || undefined,
    heightCm: formData.get("heightCm"),
    weightKg: formData.get("weightKg"),
    trainingLevel: formData.get("trainingLevel"),
    primaryGoal: formData.get("primaryGoal"),
    trainingLocation: formData.get("trainingLocation"),
    availableMinutes: formData.get("availableMinutes"),
    sessionsPerWeek: formData.get("sessionsPerWeek"),
    focusAreas: formData.get("focusAreas") || undefined,
    problemAreas: formData.get("problemAreas") || undefined,
    injuries: formData.get("injuries") || undefined,
    workoutSplitPreference: formData.get("workoutSplitPreference"),
    intensityPreference: formData.get("intensityPreference"),
    sleepEnergyStressNote: formData.get("sleepEnergyStressNote") || undefined,
    painZones: painRaw.map(String),
    equipmentTags: equipRaw.map(String),
    equipmentFreeText: formData.get("equipmentFreeText") || undefined,
  });

  if (!parsed.success) {
    return { error: parsed.error.flatten().formErrors.join(", ") };
  }

  const d = parsed.data;
  const painZones = d.painZones.filter((p): p is PainZone => PAIN_VALUES.has(p));
  const equipmentTags = d.equipmentTags.filter((t): t is EquipmentTag =>
    EQUIP_VALUES.has(t),
  );

  await prisma.$transaction(async (tx) => {
    const profile = await tx.userProfile.upsert({
      where: { userId: session.user.id },
      create: {
        userId: session.user.id,
        age: d.age,
        gender: d.gender,
        heightCm: d.heightCm,
        weightKg: d.weightKg,
        trainingLevel: d.trainingLevel,
        primaryGoal: d.primaryGoal,
        trainingLocation: d.trainingLocation,
        availableMinutes: d.availableMinutes,
        sessionsPerWeek: d.sessionsPerWeek,
        focusAreas: d.focusAreas ?? null,
        problemAreas: d.problemAreas ?? null,
        injuries: d.injuries ?? null,
        workoutSplitPreference: d.workoutSplitPreference,
        intensityPreference: d.intensityPreference,
        sleepEnergyStressNote: d.sleepEnergyStressNote ?? null,
        onboardingCompleted: true,
      },
      update: {
        age: d.age,
        gender: d.gender,
        heightCm: d.heightCm,
        weightKg: d.weightKg,
        trainingLevel: d.trainingLevel,
        primaryGoal: d.primaryGoal,
        trainingLocation: d.trainingLocation,
        availableMinutes: d.availableMinutes,
        sessionsPerWeek: d.sessionsPerWeek,
        focusAreas: d.focusAreas ?? null,
        problemAreas: d.problemAreas ?? null,
        injuries: d.injuries ?? null,
        workoutSplitPreference: d.workoutSplitPreference,
        intensityPreference: d.intensityPreference,
        sleepEnergyStressNote: d.sleepEnergyStressNote ?? null,
        onboardingCompleted: true,
      },
    });

    await tx.userProfilePainZone.deleteMany({ where: { profileId: profile.id } });
    for (const z of painZones) {
      await tx.userProfilePainZone.create({
        data: { profileId: profile.id, zone: z },
      });
    }

    await tx.userEquipment.deleteMany({
      where: {
        userId: session.user.id,
        source: { in: ["MANUAL", "FREE_TEXT"] },
      },
    });
    for (const tag of equipmentTags) {
      await tx.userEquipment.create({
        data: {
          userId: session.user.id,
          source: "MANUAL",
          tag,
          confirmed: true,
        },
      });
    }
    if (d.equipmentFreeText?.trim()) {
      await tx.userEquipment.create({
        data: {
          userId: session.user.id,
          source: "FREE_TEXT",
          tag: "OTHER",
          customLabel: d.equipmentFreeText.trim(),
          confirmed: true,
        },
      });
    }

    await tx.trainingGoal.deleteMany({ where: { userId: session.user.id } });
    await tx.trainingGoal.create({
      data: {
        userId: session.user.id,
        title: primaryGoalTitle(d.primaryGoal),
        description: "Aus dem Onboarding übernommen.",
        kind: d.primaryGoal,
        active: true,
      },
    });
  });

  revalidatePath("/dashboard");
  redirect("/dashboard");
}

function primaryGoalTitle(
  g:
    | "MUSCLE_GAIN"
    | "FAT_LOSS"
    | "GENERAL_FITNESS"
    | "MOBILITY"
    | "BACK_NECK_HEALTH"
    | "ENDURANCE"
    | "MIXED",
) {
  const m: Record<typeof g, string> = {
    MUSCLE_GAIN: "Muskelaufbau",
    FAT_LOSS: "Fettabbau",
    GENERAL_FITNESS: "Allgemeine Fitness",
    MOBILITY: "Beweglichkeit",
    BACK_NECK_HEALTH: "Rücken & Nacken",
    ENDURANCE: "Ausdauer",
    MIXED: "Gemischtes Training",
  };
  return m[g];
}
