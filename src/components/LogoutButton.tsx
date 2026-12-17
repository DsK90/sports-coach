"use client";

import { signOut } from "next-auth/react";

export function LogoutButton({ menu = false }: { menu?: boolean }) {
  if (menu) {
    return (
      <button
        type="button"
        className="flex min-h-12 w-full items-center justify-between px-4 py-3 text-left text-sm text-neutral-300 hover:bg-neutral-900"
        onClick={() => signOut({ callbackUrl: "/" })}
      >
        <span>Abmelden</span>
        <span className="text-neutral-600" aria-hidden>
          →
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      className="text-sm text-neutral-400 hover:text-white"
      onClick={() => signOut({ callbackUrl: "/" })}
    >
      Abmelden
    </button>
  );
}
