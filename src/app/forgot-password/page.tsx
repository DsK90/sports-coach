"use client";

import Link from "next/link";
import { useActionState } from "react";
import { forgotPasswordAction } from "@/actions/auth";
import { LegalFooterLinks } from "@/components/LegalFooterLinks";

export default function ForgotPasswordPage() {
  const [state, formAction] = useActionState(forgotPasswordAction, {});

  if (state.ok) {
    return (
      <div className="min-h-screen flex flex-col justify-center px-4 max-w-md mx-auto text-center gap-4">
        <p className="text-neutral-300">
          Wenn ein Konto existiert, haben wir dir eine E-Mail mit einem Link zum Zurücksetzen geschickt.
        </p>
        <Link href="/login" className="text-emerald-400">
          Zur Anmeldung
        </Link>
        <LegalFooterLinks className="pt-6" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col justify-center px-4 py-12 max-w-sm mx-auto">
      <h1 className="text-xl font-semibold mb-6 text-center">Passwort vergessen</h1>
      {state.error && (
        <p className="text-sm text-red-400 mb-4">{state.error}</p>
      )}
      <form action={formAction} className="space-y-4">
        <input
          name="email"
          type="email"
          required
          placeholder="E-Mail"
          className="w-full rounded-lg bg-neutral-900 border border-neutral-700 px-3 py-2"
        />
        <button
          type="submit"
          className="w-full rounded-xl bg-emerald-600 hover:bg-emerald-500 py-3 font-medium"
        >
          Link senden
        </button>
      </form>
      <Link href="/login" className="block text-center mt-6 text-sm text-neutral-500">
        ← Zurück
      </Link>
      <LegalFooterLinks className="pt-6" />
    </div>
  );
}
