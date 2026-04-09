import { readFile } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";

const CATALOG_ROOT = path.join(process.cwd(), "public", "catalog");

export async function GET(
  _req: Request,
  ctx: { params: Promise<{ path: string[] }> },
) {
  const { path: segments } = await ctx.params;
  if (!segments?.length) {
    return new NextResponse("Not found", { status: 404 });
  }

  const joined = path.join(...segments);
  const normalized = path.normalize(joined);
  if (normalized.includes("..")) {
    return new NextResponse("Not found", { status: 404 });
  }

  const fullPath = path.join(CATALOG_ROOT, normalized);
  const relative = path.relative(CATALOG_ROOT, fullPath);
  if (relative.startsWith("..") || path.isAbsolute(relative)) {
    return new NextResponse("Not found", { status: 404 });
  }

  if (!fullPath.toLowerCase().endsWith(".svg")) {
    return new NextResponse("Not found", { status: 404 });
  }

  try {
    const buf = await readFile(fullPath);
    return new NextResponse(buf, {
      headers: {
        "Content-Type": "image/svg+xml; charset=utf-8",
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new NextResponse("Not found", { status: 404 });
  }
}
