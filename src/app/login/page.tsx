import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "./LoginForm";
import { Suspense } from "react";
import { LegalFooterLinks } from "@/components/LegalFooterLinks";

export const metadata: Metadata = {
  title: "Anmelden",
  description: "Melde dich bei Sports Coach an, um dein heutiges Training zu öffnen.",
  robots: { index: false, follow: false },
};

type Props = { searchParams: Promise<{ notice?: string }> };

export default async function LoginPage({ searchParams }: Props) {
  const { notice } = await searchParams;
  const verified = notice === "email-verified";

  return (
    <div className="min-h-screen flex flex-col justify-center px-4 py-12">
      <div className="max-w-md mx-auto w-full space-y-8">
        <h1 className="text-2xl font-semibold text-center">Anmelden</h1>
        {verified && (
          <p className="text-sm text-center text-emerald-400 bg-emerald-950/40 border border-emerald-900 rounded-lg px-3 py-2">
            E-Mail bestätigt. Bitte melde dich erneut an.
          </p>
        )}
        <Suspense fallback={<p className="text-center text-neutral-500">Laden…</p>}>
          <LoginForm />
        </Suspense>
        <p className="text-center text-sm text-neutral-500">
          <Link href="/forgot-password" className="underline">
            Passwort vergessen
          </Link>
          {" · "}
          <Link href="/register" className="underline">
            Registrieren
          </Link>
        </p>
        <p className="text-center">
          <Link href="/" className="text-sm text-neutral-500 hover:text-neutral-300">
            ← Start
          </Link>
        </p>
        <LegalFooterLinks className="pt-4" />
      </div>
    </div>
  );
}
