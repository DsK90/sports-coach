import type { Metadata } from "next";
import Link from "next/link";
import { auth } from "@/auth";
import { LogoutButton } from "@/components/LogoutButton";
import prisma from "@/lib/prisma";
import { InferenceActions } from "./InferenceActions";

export const metadata: Metadata = {
  title: "Profil",
};

const LINKS = [
  { href: "/history", label: "Historie", hint: "Abgeschlossene Trainings" },
  { href: "/settings", label: "Einstellungen", hint: "Sätze, Pausen, Konto" },
  { href: "/workspace", label: "Arbeitsraum", hint: "Notizen" },
  { href: "/credits", label: "Credits", hint: "Bildnachweise" },
  { href: "/legal", label: "Rechtliches", hint: "Datenschutz und Hinweise" },
] as const;

export default async function ProfilePage() {
  const session = await auth();
  if (!session?.user?.id) return null;

  const [equipment, pending] = await Promise.all([
    prisma.userEquipment.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: "desc" },
    }),
    prisma.equipmentInference.findMany({
      where: {
        status: "PENDING",
        photo: { userId: session.user.id },
      },
      include: { photo: true },
    }),
  ]);

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-semibold tracking-tight">Profil</h1>
        <p className="mt-1 text-sm text-neutral-400">{session.user.email ?? "Konto"}</p>
      </header>

      <nav aria-label="Weiteres" className="overflow-hidden rounded-2xl border border-neutral-800">
        <ul className="divide-y divide-neutral-800">
          {LINKS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="flex min-h-14 items-center justify-between gap-3 px-4 py-3 hover:bg-neutral-900"
              >
                <span>
                  <span className="block text-sm font-medium text-neutral-100">{item.label}</span>
                  <span className="block text-xs text-neutral-500">{item.hint}</span>
                </span>
                <span className="text-neutral-600" aria-hidden>
                  →
                </span>
              </Link>
            </li>
          ))}
          <li>
            <LogoutButton menu />
          </li>
        </ul>
      </nav>

      <section className="space-y-3">
        <h2 className="text-sm font-medium text-neutral-300">Equipment</h2>
        {equipment.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-neutral-800 px-4 py-6 text-sm text-neutral-500">
            Noch nichts hinterlegt. Die manuelle Auswahl aus dem Onboarding hat Vorrang vor
            Foto-Vorschlägen.
          </p>
        ) : (
          <ul className="divide-y divide-neutral-800 overflow-hidden rounded-2xl border border-neutral-800 text-sm">
            {equipment.map((item) => (
              <li key={item.id} className="px-4 py-3">
                <span className="text-neutral-100">{item.tag ?? "Gerät"}</span>
                {item.customLabel ? (
                  <span className="text-neutral-400"> — {item.customLabel}</span>
                ) : null}
                <span className="mt-0.5 block text-xs text-neutral-500">{item.source}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="space-y-3">
        <h2 className="text-sm font-medium text-neutral-300">Aus Fotos</h2>
        {pending.length === 0 ? (
          <p className="text-sm text-neutral-500">Keine offenen Vorschläge.</p>
        ) : (
          <ul className="space-y-3">
            {pending.map((inf) => (
              <li
                key={inf.id}
                className="flex flex-col gap-3 rounded-2xl border border-neutral-800 p-3 sm:flex-row"
              >
                <div className="aspect-video w-full shrink-0 overflow-hidden rounded-xl bg-neutral-900 sm:aspect-square sm:w-28">
                  {/* eslint-disable-next-line @next/next/no-img-element -- auth-guarded API URL */}
                  <img
                    src={`/api/equipment-file?key=${encodeURIComponent(inf.photo.storageKey)}`}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex-1 space-y-2">
                  <p className="font-medium">
                    {inf.tag}{" "}
                    <span className="text-sm text-neutral-500">
                      ({Math.round(inf.confidence * 100)} %)
                    </span>
                  </p>
                  {inf.note ? <p className="text-xs text-neutral-500">{inf.note}</p> : null}
                  <InferenceActions inferenceId={inf.id} />
                </div>
              </li>
            ))}
          </ul>
        )}
        <p className="text-xs text-neutral-600">
          KI-Vorschläge gelten erst nach deiner Bestätigung.
        </p>
      </section>
    </div>
  );
}
