"use client";

import Link from "next/link";
import { useActionState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { resetPasswordAction } from "@/actions/auth";

function ResetForm() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token") ?? "";
  const [state, formAction] = useActionState(resetPasswordAction, {});

  if (state.ok) {
    return (
      <div className="text-center space-y-4">
        <p>Passwort wurde aktualisiert.</p>
        <Link href="/login" className="text-emerald-400">
          Anmelden
        </Link>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-4">
      <input type="hidden" name="token" value={token} />
      {state.error && <p className="text-sm text-red-400">{state.error}</p>}
      <input
        name="password"
        type="password"
        required
        minLength={8}
        placeholder="Neues Passwort"
        className="w-full rounded-lg bg-neutral-900 border border-neutral-700 px-3 py-2"
      />
      <button
        type="submit"
        className="w-full rounded-xl bg-emerald-600 hover:bg-emerald-500 py-3 font-medium"
      >
        Passwort speichern
      </button>
    </form>
  );
}

export default function ResetPasswordPage() {
  return (
    <div className="min-h-screen flex flex-col justify-center px-4 py-12 max-w-sm mx-auto">
      <h1 className="text-xl font-semibold mb-6 text-center">Neues Passwort</h1>
      <Suspense fallback={<p className="text-center text-neutral-500">Laden…</p>}>
        <ResetForm />
      </Suspense>
    </div>
  );
}
