import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import { InferenceActions } from "./InferenceActions";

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
      <h1 className="text-2xl font-semibold">Profil & Equipment</h1>

      <section>
        <h2 className="text-sm font-medium text-neutral-400 mb-2">Dein Equipment</h2>
        <ul className="text-sm space-y-1">
          {equipment.length === 0 && (
            <li className="text-neutral-500">Noch nichts hinterlegt.</li>
          )}
          {equipment.map((e) => (
            <li key={e.id}>
              {e.tag ?? "—"}
              {e.customLabel ? ` — ${e.customLabel}` : ""}{" "}
              <span className="text-neutral-600">({e.source})</span>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-sm font-medium text-neutral-400 mb-2">
          Aus Fotos (zur Bestätigung)
        </h2>
        {pending.length === 0 ? (
          <p className="text-sm text-neutral-500">Keine offenen Vorschläge.</p>
        ) : (
          <ul className="space-y-4">
            {pending.map((inf) => (
              <li
                key={inf.id}
                className="border border-neutral-800 rounded-xl p-3 flex gap-3 flex-col sm:flex-row"
              >
                <div className="w-full sm:w-32 aspect-video sm:aspect-square rounded-lg overflow-hidden bg-neutral-900 shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element -- auth-guarded API URL */}
                  <img
                    src={`/api/equipment-file?key=${encodeURIComponent(inf.photo.storageKey)}`}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 space-y-2">
                  <p className="font-medium">
                    {inf.tag}{" "}
                    <span className="text-neutral-500 text-sm">
                      ({Math.round(inf.confidence * 100)} %)
                    </span>
                  </p>
                  {inf.note && <p className="text-xs text-neutral-500">{inf.note}</p>}
                  <InferenceActions inferenceId={inf.id} />
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <p className="text-xs text-neutral-600">
        Manuelle Auswahl im Onboarding hat immer Vorrang. KI-Vorschläge musst du bestätigen.
      </p>
    </div>
  );
}
