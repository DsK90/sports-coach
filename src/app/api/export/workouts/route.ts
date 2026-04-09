import { auth } from "@/auth";
import { checkSensitiveApiRateLimit } from "@/lib/rate-limit";
import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

function csvEscape(s: string | number | null | undefined): string {
  if (s == null) return "";
  const t = String(s);
  if (/[",\n\r]/.test(t)) return `"${t.replace(/"/g, '""')}"`;
  return t;
}

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const rl = await checkSensitiveApiRateLimit("exportCsv", session.user.id);
  if (!rl.ok) {
    return new NextResponse("Zu viele Exporte. Bitte später erneut.", {
      status: 429,
      headers: {
        "Retry-After": String(Math.max(1, Math.ceil(rl.retryAfterMs / 1000))),
      },
    });
  }

  const rows = await prisma.workoutSession.findMany({
    where: { userId: session.user.id, status: "COMPLETED" },
    orderBy: { startedAt: "desc" },
    take: 1000,
    include: {
      plan: { select: { name: true } },
      exercises: {
        orderBy: { sortOrder: "asc" },
        include: {
          exercise: { select: { name: true } },
          sets: { orderBy: { setIndex: "asc" } },
        },
      },
    },
  });

  const lines: string[] = [
    [
      "sessionId",
      "startedAt",
      "planName",
      "exercise",
      "setIndex",
      "reps",
      "weightKg",
      "durationSec",
      "rpe",
    ].join(","),
  ];

  for (const ws of rows) {
    const started = ws.startedAt.toISOString();
    const planName = ws.plan?.name ?? "";
    for (const se of ws.exercises) {
      const exName = se.exercise.name;
      for (const st of se.sets) {
        lines.push(
          [
            csvEscape(ws.id),
            csvEscape(started),
            csvEscape(planName),
            csvEscape(exName),
            st.setIndex,
            st.reps ?? "",
            st.weightKg ?? "",
            st.durationSec ?? "",
            st.rpe ?? "",
          ].join(","),
        );
      }
    }
  }

  const body = lines.join("\r\n");
  const filename = `sports-coach-workouts-${new Date().toISOString().slice(0, 10)}.csv`;

  return new NextResponse(body, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}"`,
    },
  });
}
