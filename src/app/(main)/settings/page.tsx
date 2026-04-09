import Link from "next/link";
import { auth } from "@/auth";

export default async function SettingsPage() {
  const session = await auth();
  const aiOn = process.env.AI_ENABLED === "true";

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

      <section className="rounded-2xl border border-neutral-800 bg-neutral-900/40 p-4 space-y-2">
        <h2 className="text-sm font-medium text-neutral-300">Training & Musik</h2>
        <p className="text-sm text-neutral-400">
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
