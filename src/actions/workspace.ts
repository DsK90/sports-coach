"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import { runWorkspaceAssistant } from "@/lib/ai/workspace-assistant";

export async function saveWorkspaceScratchpad(content: string) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthorized");
  await prisma.workspaceScratchpad.upsert({
    where: { userId: session.user.id },
    create: { userId: session.user.id, content },
    update: { content },
  });
  revalidatePath("/workspace");
}

export async function workspaceAssistAction(input: {
  message: string;
  includeNotes: boolean;
}): Promise<{ reply?: string; error?: string }> {
  const session = await auth();
  if (!session?.user?.id) return { error: "Nicht angemeldet." };
  const msg = input.message.trim().slice(0, 8_000);
  if (!msg) return { error: "Bitte eine Frage eingeben." };

  let notesContext: string | undefined;
  if (input.includeNotes) {
    const pad = await prisma.workspaceScratchpad.findUnique({
      where: { userId: session.user.id },
    });
    notesContext = pad?.content ?? "";
  }

  const reply = await runWorkspaceAssistant({
    userId: session.user.id,
    userMessage: msg,
    notesContext,
  });

  if (reply === null) {
    return {
      error:
        "KI nicht verfügbar (AI_ENABLED oder OPENAI_API_KEY prüfen). Du kannst weiter im Editor arbeiten.",
    };
  }
  return { reply };
}
