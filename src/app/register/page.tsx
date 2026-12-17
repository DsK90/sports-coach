"use client";

import Link from "next/link";
import { useActionState, useEffect } from "react";
import { useFormStatus } from "react-dom";
import { registerAction } from "@/actions/auth";
import { LegalFooterLinks } from "@/components/LegalFooterLinks";

function Submit() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 py-3 font-medium"
    >
      {pending ? "…" : "Konto anlegen"}
    </button>
  );
}

export default function RegisterPage() {
  const [state, formAction] = useActionState(registerAction, {});

  useEffect(() => {
    if (state.ok) (window as Window & { umami?: { track: (event: string) => void } }).umami?.track("signup");
  }, [state.ok]);

  if (state.ok) {
    return (
      <div className="min-h-screen flex flex-col justify-center px-4 py-12 max-w-md mx-auto text-center space-y-4">
        <h1 className="text-xl font-semibold">Fast geschafft</h1>
        <p className="text-neutral-400">
          Wir haben dir eine E-Mail mit Bestätigungslink geschickt. Bitte prüfe dein Postfach
          (und den Spam-Ordner).
        </p>
        <Link href="/login" className="text-emerald-400 hover:underline">
          Zur Anmeldung
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col justify-center px-4 py-12">
      <div className="max-w-sm mx-auto w-full space-y-6">
        <h1 className="text-2xl font-semibold text-center">Registrieren</h1>
        {state.error && (
          <p className="text-sm text-red-400 bg-red-950/50 border border-red-900 rounded-lg px-3 py-2">
            {state.error}
          </p>
        )}
        <form action={formAction} className="space-y-4">
          <div>
            <label className="block text-sm text-neutral-400 mb-1">Name (optional)</label>
            <input
              name="name"
              className="w-full rounded-lg bg-neutral-900 border border-neutral-700 px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm text-neutral-400 mb-1">E-Mail</label>
            <input
              name="email"
              type="email"
              required
              className="w-full rounded-lg bg-neutral-900 border border-neutral-700 px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm text-neutral-400 mb-1">Passwort</label>
            <input
              name="password"
              type="password"
              required
              minLength={8}
              className="w-full rounded-lg bg-neutral-900 border border-neutral-700 px-3 py-2"
            />
          </div>
          <label className="flex items-start gap-2 text-xs text-neutral-400 cursor-pointer">
            <input
              type="checkbox"
              name="acceptLegal"
              value="on"
              required
              className="mt-0.5 rounded border-neutral-600"
            />
            <span>
              Ich habe die{" "}
              <Link href="/legal" className="text-emerald-400 underline hover:text-emerald-300">
                rechtlichen Hinweise und den Datenschutzüberblick
              </Link>{" "}
              gelesen und stimme der Nutzung im beschriebenen Rahmen zu.
            </span>
          </label>
          <Submit />
        </form>
        <p className="text-center text-sm">
          <Link href="/login" className="text-neutral-400 hover:text-white underline">
            Bereits ein Konto?
          </Link>
        </p>
        <LegalFooterLinks className="pt-2" />
      </div>
    </div>
  );
}
