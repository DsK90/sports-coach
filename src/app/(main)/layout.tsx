import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";
import { auth } from "@/auth";
import { AppShell } from "@/components/app-shell";
import prisma from "@/lib/prisma";

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
};

export default async function MainAppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session?.user) redirect("/login");
  if (!session.user.emailVerified) redirect("/verify-email");

  const profile = await prisma.userProfile.findUnique({
    where: { userId: session.user.id },
  });
  if (!profile?.onboardingCompleted) redirect("/onboarding");

  return <AppShell>{children}</AppShell>;
}
