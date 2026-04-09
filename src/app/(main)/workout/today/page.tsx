import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { ensureDailyPlan } from "@/lib/planning/generate-daily-plan";

type Props = { searchParams: Promise<{ planId?: string }> };

export default async function WorkoutTodayPage({ searchParams }: Props) {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");
  const { planId } = await searchParams;
  if (planId) {
    redirect(`/workout/start?planId=${encodeURIComponent(planId)}`);
  }
  const plan = await ensureDailyPlan(session.user.id);
  redirect(`/workout/start?planId=${encodeURIComponent(plan.id)}`);
}
