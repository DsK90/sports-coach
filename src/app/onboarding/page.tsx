import { redirect } from "next/navigation";
import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import { OnboardingForm } from "./OnboardingForm";

export default async function OnboardingPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");
  const profile = await prisma.userProfile.findUnique({
    where: { userId: session.user.id },
  });
  if (profile?.onboardingCompleted) redirect("/dashboard");
  return (
    <div className="min-h-screen px-4 py-8 max-w-lg mx-auto">
      <h1 className="text-2xl font-semibold mb-2">Onboarding</h1>
      <p className="text-neutral-400 text-sm mb-8">
        Damit wir passende Pläne erstellen können, brauchen wir ein paar Angaben.
      </p>
      <OnboardingForm />
    </div>
  );
}
