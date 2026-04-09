import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import { WorkspacePanel } from "./WorkspacePanel";

export default async function WorkspacePage() {
  const session = await auth();
  if (!session?.user?.id) return null;

  const pad = await prisma.workspaceScratchpad.findUnique({
    where: { userId: session.user.id },
  });

  const aiConfigured =
    process.env.AI_ENABLED === "true" && !!process.env.OPENAI_API_KEY;

  return (
    <WorkspacePanel initialContent={pad?.content ?? ""} aiConfigured={aiConfigured} />
  );
}
