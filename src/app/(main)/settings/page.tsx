import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import { SetsPerExerciseForm } from "./SetsPerExerciseForm";

export default async function SettingsPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const aiOn = process.env.AI_ENABLED === "true";

  const profile = await prisma.userProfile.findUnique({
    where: { userId: session.user.id },
    select: { setsPerExercise: true },
  });

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-semibold">Einstellungen</h1>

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
          <SetsPerExerciseForm initialValue={profile.setsPerExercise} />
        ) : (
          <p className="text-sm text-neutral-500">
            Bitte zuerst das{" "}
            <Link href="/onboarding" className="text-emerald-400">
              Onboarding
            </Link>{" "}
            abschließen.
          </p>
        )}
        <p className="text-sm text-neutral-400 border-t border-neutral-800 pt-4">
          Musik wird nicht in der App gestreamt. Du kannst parallel Spotify, YouTube o. Ä. nutzen —
          der Workout-Screen bleibt fokussiert auf Sets und Timer.
        </p>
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
          Eigener Bereich mit Editor und optionalem KI-Assistenten für Notizen zum Projekt / Training.
        </p>
        <Link href="/workspace" className="text-sm text-emerald-400">
          Arbeitsraum öffnen →
        </Link>
      </section>
    </div>
  );
}
