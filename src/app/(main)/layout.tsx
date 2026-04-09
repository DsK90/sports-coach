import Link from "next/link";
import Image from "next/image";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import { LogoutButton } from "@/components/LogoutButton";
import { LegalFooterLinks } from "@/components/LegalFooterLinks";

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

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-10 border-b border-neutral-800 bg-neutral-950/95 backdrop-blur px-4 py-3 flex flex-wrap items-center gap-4 text-sm">
        <span className="font-semibold text-emerald-400 mr-2 inline-flex items-center gap-2">
          <Image
            src="/favicon-32x32.png"
            alt="Sports Coach Logo"
            width={18}
            height={18}
            className="rounded-[3px]"
          />
          Sports Coach
        </span>
        <Link className="text-neutral-300 hover:text-white" href="/dashboard">
          Dashboard
        </Link>
        <Link className="text-neutral-300 hover:text-white" href="/workout/today">
          Heute
        </Link>
        <Link className="text-neutral-300 hover:text-white" href="/progress">
          Fortschritt
        </Link>
        <Link className="text-neutral-300 hover:text-white" href="/history">
          Historie
        </Link>
        <Link className="text-neutral-300 hover:text-white" href="/programs">
          Programme
        </Link>
        <Link className="text-neutral-300 hover:text-white" href="/profile">
          Profil
        </Link>
        <Link className="text-neutral-300 hover:text-white" href="/settings">
          Einstellungen
        </Link>
        <Link className="text-neutral-300 hover:text-white" href="/credits">
          Credits
        </Link>
        <Link className="text-neutral-300 hover:text-white" href="/workspace">
          Arbeitsraum
        </Link>
        <span className="flex-1" />
        <LogoutButton />
      </header>
      <main className="flex-1 p-4 max-w-lg mx-auto w-full pb-8">{children}</main>
      <footer className="border-t border-neutral-800/80 px-4 py-4 mt-auto">
        <LegalFooterLinks />
      </footer>
    </div>
  );
}
