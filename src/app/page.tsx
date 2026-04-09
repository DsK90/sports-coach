import Link from "next/link";
import { LegalFooterLinks } from "@/components/LegalFooterLinks";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-16 gap-8 bg-gradient-to-b from-neutral-900 to-neutral-950">
      <div className="max-w-md text-center space-y-4">
        <h1 className="text-3xl font-bold tracking-tight">Sports Coach</h1>
        <p className="text-neutral-400 text-balance">
          Tägliche Trainingspläne, Tracking, Audio-Cues und Auswertung — für dein
          persönliches Training.
        </p>
      </div>
      <div className="flex flex-col sm:flex-row gap-3 w-full max-w-xs">
        <Link
          href="/login"
          className="rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-medium py-3 px-6 text-center"
        >
          Anmelden
        </Link>
        <Link
          href="/register"
          className="rounded-xl border border-neutral-600 hover:border-neutral-500 py-3 px-6 text-center text-neutral-200"
        >
          Registrieren
        </Link>
      </div>
      <LegalFooterLinks className="mt-8" />
    </div>
  );
}
