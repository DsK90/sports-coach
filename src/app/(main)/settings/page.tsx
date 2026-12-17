import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { ProfileBackLink } from "@/components/profile-back-link";
import prisma from "@/lib/prisma";
import { RestBetweenSetsForm } from "./RestBetweenSetsForm";
import { SetsPerExerciseForm } from "./SetsPerExerciseForm";

export const metadata: Metadata = {
  title: "Einstellungen",
};

export default async function SettingsPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const aiOn = process.env.AI_ENABLED === "true";

  const profile = await prisma.userProfile.findUnique({
    where: { userId: session.user.id },
    select: { setsPerExercise: true, restBetweenSetsSec: true },
  });

  return (
    <div className="space-y-8">
      <ProfileBackLink />
      <h1 className="text-3xl font-semibold tracking-tight">Einstellungen</h1>

      <section className="rounded-2xl border border-neutral-800 bg-neutral-900/40 p-4 space-y-2">
        <h2 className="text-sm font-medium text-neutral-300">Konto</h2>
        <p className="text-sm text-neutral-400">
          E-Mail:{" "}
          <span className="text-neutral-200">{session?.user?.email ?? "—"}</span>
        </p>
        <Link href="/forgot-password" className="text-sm text-emerald-400 inline-block">
          Passwort ändern (Reset-Link)
        </Link>
      </section>

      <section className="rounded-2xl border border-neutral-800 bg-neutral-900/40 p-4 space-y-2">
        <h2 className="text-sm font-medium text-neutral-300">KI-Funktionen</h2>
        <p className="text-sm text-neutral-400">
          Status:{" "}
          {aiOn ? (
            <span className="text-amber-200">aktiv</span>
          ) : (
            <span className="text-neutral-300">aus (nur regelbasierte Pläne)</span>
          )}
        </p>
        <p className="text-xs text-neutral-600">
          Schalter über Umgebungsvariablen (<code className="text-neutral-500">AI_ENABLED</code>).
          Server neu starten nach Änderung.
        </p>
      </section>

      <section className="rounded-2xl border border-neutral-800 bg-neutral-900/40 p-4 space-y-4">
        <h2 className="text-sm font-medium text-neutral-300">Training</h2>
        {profile ? (
          <div className="space-y-6">
            <SetsPerExerciseForm initialValue={profile.setsPerExercise} />
            <RestBetweenSetsForm initialValue={profile.restBetweenSetsSec} />
          </div>
        ) : (
          <p className="text-sm text-neutral-500">
            Bitte zuerst das{" "}
            <Link href="/onboarding" className="text-emerald-400">
              Onboarding
            </Link>{" "}
            abschließen.
          </p>
        )}
      </section>

      <section className="rounded-2xl border border-neutral-800 bg-neutral-900/40 p-4 space-y-2">
        <h2 className="text-sm font-medium text-neutral-300">Profil & Equipment</h2>
        <Link href="/profile" className="text-sm text-emerald-400">
          Zum Profil (Equipment, Foto-Vorschläge) →
        </Link>
      </section>

      <section className="rounded-2xl border border-neutral-800 bg-neutral-900/40 p-4 space-y-2">
        <h2 className="text-sm font-medium text-neutral-300">Arbeitsraum</h2>
        <p className="text-sm text-neutral-400">
          Eigener Bereich mit Editor für Notizen zum Projekt oder Training.
        </p>
        <Link href="/workspace" className="text-sm text-emerald-400">
          Arbeitsraum öffnen →
        </Link>
      </section>
    </div>
  );
}
