import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { verifyEmailTokenAction } from "@/actions/auth";
import { VerifyPending } from "./VerifyPending";

export const metadata: Metadata = {
  title: "E-Mail bestätigen",
  robots: { index: false, follow: false },
};

type Props = { searchParams: Promise<{ token?: string }> };

export default async function VerifyEmailPage({ searchParams }: Props) {
  const { token } = await searchParams;
  const session = await auth();

  if (session?.user?.emailVerified) {
    redirect("/dashboard");
  }

  if (token) {
    const res = await verifyEmailTokenAction(token);
    if (res.ok) {
      redirect("/login?notice=email-verified");
    }
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center gap-4">
        <p className="text-red-400">{res.error}</p>
        <Link href="/register" className="text-emerald-400">
          Neu registrieren
        </Link>
      </div>
    );
  }

  if (session?.user?.email && !session.user.emailVerified) {
    return <VerifyPending email={session.user.email} />;
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center gap-4">
      <p className="text-neutral-400 max-w-md">
        Öffne den Bestätigungslink aus der Registrierungs-E-Mail, oder melde dich an, falls du
        noch eine ausstehende Bestätigung hast.
      </p>
      <Link href="/login" className="text-emerald-400">
        Zur Anmeldung
      </Link>
    </div>
  );
}
