"use client";

import { useActionState } from "react";
import { resendVerificationEmailAction } from "@/actions/auth";

export function VerifyPending({ email }: { email: string }) {
  const [state, formAction] = useActionState(resendVerificationEmailAction, {});

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center gap-6 max-w-md mx-auto">
      <h1 className="text-xl font-semibold">E-Mail bestätigen</h1>
      <p className="text-neutral-400">
        Wir haben eine Nachricht an <strong className="text-neutral-200">{email}</strong> geschickt.
        Bitte den Link in der E-Mail öffnen.
      </p>
      {state.error && (
        <p className="text-sm text-red-400 w-full">{state.error}</p>
      )}
      {state.ok && (
        <p className="text-sm text-emerald-400">Neuer Link wurde gesendet.</p>
      )}
      <form action={formAction}>
        <button
          type="submit"
          className="rounded-xl border border-neutral-600 px-5 py-2.5 text-sm hover:bg-neutral-900"
        >
          Link erneut senden
        </button>
      </form>
      <p className="text-xs text-neutral-600">
        Nach der Bestätigung wirst du zur Anmeldung weitergeleitet (Session wird erneuert).
      </p>
    </div>
  );
}
