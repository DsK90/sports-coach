import { auth } from "@/auth";
import { getClientKeyFromHeaders } from "@/lib/client-ip";
import { checkSensitiveApiRateLimit } from "@/lib/rate-limit";
import fs from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";

const MAX_KEY_LEN = 512;

export async function GET(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const rl = await checkSensitiveApiRateLimit(
    "equipmentFile",
    `${session.user.id}:${getClientKeyFromHeaders(req.headers)}`,
  );
  if (!rl.ok) {
    return new NextResponse("Zu viele Anfragen.", {
      status: 429,
      headers: {
        "Retry-After": String(Math.max(1, Math.ceil(rl.retryAfterMs / 1000))),
      },
    });
  }

  const url = new URL(req.url);
  const key = url.searchParams.get("key");
  if (!key || key.length > MAX_KEY_LEN || !key.startsWith(`equipment/${session.user.id}/`)) {
    return new NextResponse("Forbidden", { status: 403 });
  }
  const safe = key.replace(/\.\./g, "");
  const filePath = path.join(process.cwd(), "storage", safe);
  try {
    const buf = await fs.readFile(filePath);
    const ext = path.extname(safe).toLowerCase();
    const type =
      ext === ".png"
        ? "image/png"
        : ext === ".webp"
          ? "image/webp"
          : "image/jpeg";
    return new NextResponse(buf, {
      headers: {
        "Content-Type": type,
        "Cache-Control": "private, max-age=3600",
      },
    });
  } catch {
    return new NextResponse("Not found", { status: 404 });
  }
}
