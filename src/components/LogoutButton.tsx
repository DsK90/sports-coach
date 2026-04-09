"use client";

import { signOut } from "next-auth/react";

export function LogoutButton() {
  return (
    <button
      type="button"
      className="text-neutral-400 hover:text-white text-sm"
      onClick={() => signOut({ callbackUrl: "/" })}
    >
      Abmelden
    </button>
  );
}
