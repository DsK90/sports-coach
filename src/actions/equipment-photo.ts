"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import { inferEquipmentFromImageBase64 } from "@/lib/ai/vision-equipment";
import { ensureEquipmentDir, equipmentPublicPath } from "@/lib/storage-path";
import fs from "fs/promises";
import path from "path";
import { checkSensitiveApiRateLimit } from "@/lib/rate-limit";
import { randomToken } from "@/lib/tokens";

const MAX_BYTES = 4 * 1024 * 1024;
const ALLOWED = new Set(["image/jpeg", "image/png", "image/webp"]);

export async function uploadEquipmentPhotoAction(
  _prev: unknown,
  formData: FormData,
): Promise<{ ok?: true; error?: string; photoId?: string }> {
  const session = await auth();
  if (!session?.user?.id) return { error: "Nicht angemeldet." };
  const rl = await checkSensitiveApiRateLimit("equipmentUpload", session.user.id);
  if (!rl.ok) return { error: "Zu viele Uploads. Bitte später erneut." };
  const file = formData.get("file");
  if (!(file instanceof File)) return { error: "Keine Datei." };
  if (file.size > MAX_BYTES) return { error: "Max. 4 MB." };
  if (!ALLOWED.has(file.type)) return { error: "Nur JPEG, PNG oder WebP." };

  const buf = Buffer.from(await file.arrayBuffer());
  const userId = session.user.id;
  const dir = await ensureEquipmentDir(userId);
  const ext = file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg";
  const name = `${randomToken(8)}.${ext}`;
  const rel = equipmentPublicPath(userId, name);
  await fs.writeFile(path.join(process.cwd(), "storage", rel), buf);

  const photo = await prisma.equipmentPhoto.create({
    data: {
      userId,
      storageKey: rel,
      mimeType: file.type,
      sizeBytes: buf.length,
    },
  });

  const b64 = buf.toString("base64");
  const hits = await inferEquipmentFromImageBase64({
    userId,
    imageBase64: b64,
    mimeType: file.type,
  });

  for (const h of hits) {
    if (h.confidence < 0.35) continue;
    await prisma.equipmentInference.create({
      data: {
        photoId: photo.id,
        tag: h.tag,
        confidence: h.confidence,
        status: "PENDING",
        note: h.note ?? null,
      },
    });
  }

  await prisma.equipmentPhoto.update({
    where: { id: photo.id },
    data: { analyzedAt: new Date() },
  });

  revalidatePath("/profile");
  return { ok: true, photoId: photo.id };
}

export async function confirmInferenceAction(inferenceId: string, confirm: boolean) {
  const session = await auth();
  if (!session?.user?.id) return { error: "Nicht angemeldet." };
  const inf = await prisma.equipmentInference.findFirst({
    where: {
      id: inferenceId,
      photo: { userId: session.user.id },
    },
    include: { photo: true },
  });
  if (!inf) return { error: "Nicht gefunden." };

  if (!confirm) {
    await prisma.equipmentInference.update({
      where: { id: inferenceId },
      data: { status: "REJECTED" },
    });
    revalidatePath("/profile");
    return { ok: true };
  }

  await prisma.$transaction(async (tx) => {
    await tx.equipmentInference.update({
      where: { id: inferenceId },
      data: { status: "CONFIRMED" },
    });
    await tx.userEquipment.create({
      data: {
        userId: session.user.id,
        source: "VISION",
        tag: inf.tag,
        inferenceId: inf.id,
        confirmed: true,
      },
    });
  });
  revalidatePath("/profile");
  return { ok: true };
}
