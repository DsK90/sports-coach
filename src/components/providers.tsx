"use client";

import type { Session } from "next-auth";
import { SessionProvider } from "next-auth/react";
import { MusicProvider } from "@/lib/music/music-store";

export function Providers({
  children,
  session,
}: {
  children: React.ReactNode;
  session: Session | null;
}) {
  return (
    <SessionProvider session={session}>
      <MusicProvider>{children}</MusicProvider>
    </SessionProvider>
  );
}
