"use server";

import { redirect } from "next/navigation";
import { PainZone } from "@prisma/client";
import { auth } from "@/auth";
import { createWorkoutSessionFromPlan } from "@/lib/workout-session-start";

const PAIN_VALUES = new Set<string>(Object.values(PainZone));

export async function startWorkoutSessionAction(
  _prev: unknown,
  formData: FormData,
): Promise<{ error?: string }> {
  const session = await auth();
  if (!session?.user?.id) return { error: "Nicht angemeldet." };

  const planId = String(formData.get("planId") ?? "").trim();
  if (!planId) return { error: "Kein Plan angegeben." };

  const painZones = formData
    .getAll("painZones")
    .map(String)
    .filter((z): z is PainZone => PAIN_VALUES.has(z));

  let sessionId: string;
  try {
    sessionId = await createWorkoutSessionFromPlan({
      userId: session.user.id,
      planId,
      painZones,
    });
  } catch {
    return { error: "Training konnte nicht gestartet werden." };
  }
  redirect(`/workout/session/${sessionId}`);
}
