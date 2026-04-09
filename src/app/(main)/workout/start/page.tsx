import { redirect } from "next/navigation";
import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import { startWorkoutFromPlan } from "@/actions/workout";

type Props = { searchParams: Promise<{ planId?: string }> };

export default async function WorkoutStartPage({ searchParams }: Props) {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");
  const { planId } = await searchParams;
  if (!planId) redirect("/dashboard");

  const plan = await prisma.workoutPlan.findFirst({
    where: { id: planId, userId: session.user.id },
    include: { exercises: true },
  });
  if (!plan) redirect("/dashboard");
  if (plan.exercises.length === 0) redirect("/dashboard");

  const id = await startWorkoutFromPlan(plan.id);
  redirect(`/workout/session/${id}`);
}
