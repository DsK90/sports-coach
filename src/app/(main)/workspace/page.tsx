import type { Metadata } from "next";
import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import { WorkspacePanel } from "./WorkspacePanel";

export const metadata: Metadata = {
  title: "Arbeitsraum",
};

export default async function WorkspacePage() {
  const session = await auth();
  if (!session?.user?.id) return null;

  const pad = await prisma.workspaceScratchpad.findUnique({
    where: { userId: session.user.id },
  });

  return <WorkspacePanel initialContent={pad?.content ?? ""} />;
}
