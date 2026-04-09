"use client";

import * as Sentry from "@sentry/nextjs";
import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_SENTRY_DSN) {
      Sentry.captureException(error);
    }
  }, [error]);

  return (
    <html lang="de">
      <body className="min-h-screen flex flex-col items-center justify-center gap-4 bg-neutral-950 text-neutral-200 px-6">
        <h1 className="text-xl font-semibold">Etwas ist schiefgelaufen</h1>
        <button
          type="button"
          onClick={() => reset()}
          className="rounded-xl bg-emerald-600 hover:bg-emerald-500 px-5 py-2 font-medium"
        >
          Erneut versuchen
        </button>
      </body>
    </html>
  );
}
