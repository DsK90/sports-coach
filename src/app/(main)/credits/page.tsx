import prisma from "@/lib/prisma";
import {
  exerciseMediaForCreditsRollup,
  exerciseMediaMayDisplay,
  toClientExerciseMedia,
} from "@/lib/exercise-media";
import { ExerciseMediaAttribution } from "@/components/ExerciseMediaDisplay";
import type { Exercise, ExerciseMedia, MediaKind } from "@prisma/client";

function collectUniqueImageSources(
  exercises: (Exercise & { media: ExerciseMedia[] })[],
): string[] {
  const set = new Set<string>();
  for (const ex of exercises) {
    if (ex.imageSourceName?.trim()) set.add(ex.imageSourceName.trim());
    for (const m of ex.media) {
      if (m.attributionSource?.trim()) set.add(m.attributionSource.trim());
    }
  }
  return [...set].sort((a, b) => a.localeCompare(b, "de"));
}

function exerciseNamesWithAttributionPolicy(
  exercises: (Exercise & { media: ExerciseMedia[] })[],
): string[] {
  return exercises
    .filter((e) => e.imageAttributionRequired)
    .map((e) => e.name)
    .sort((a, b) => a.localeCompare(b, "de"));
}

function countDisplayableMediaByLicense(
  exercises: (Exercise & { media: ExerciseMedia[] })[],
  license: ExerciseMedia["license"],
): number {
  return exercises
    .flatMap((e) => e.media)
    .filter((m) => m.license === license && exerciseMediaMayDisplay(m)).length;
}

function kindLabel(kind: MediaKind): string {
  switch (kind) {
    case "IMAGE":
      return "Bild";
    case "GIF":
      return "GIF";
    case "VIDEO_LINK":
      return "Video (extern)";
    default:
      return kind;
  }
}

export default async function CreditsPage() {
  const exercises = await prisma.exercise.findMany({
    orderBy: { name: "asc" },
    include: { media: { orderBy: { sortOrder: "asc" } } },
  });

  const sections = exercises
    .map((ex) => ({
      id: ex.id,
      name: ex.name,
      media: ex.media.filter(exerciseMediaForCreditsRollup),
    }))
    .filter((s) => s.media.length > 0);

  const imageSourcesOverview = collectUniqueImageSources(exercises);
  const exerciseNamesPolicy = exerciseNamesWithAttributionPolicy(exercises);
  const countMediaAttributionRequired = exercises
    .flatMap((e) => e.media)
    .filter(exerciseMediaForCreditsRollup).length;
  const countMediaNoAttributionNeeded = countDisplayableMediaByLicense(
    exercises,
    "CLEARED_NO_ATTRIBUTION_NEEDED",
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-white mb-2">Bildnachweise & Credits</h1>
        <p className="text-sm text-neutral-400 leading-relaxed">
          Diese Seite erreichst du jederzeit über die Kopfzeile{" "}
          <span className="text-neutral-300">Credits</span> (Route{" "}
          <code className="text-[13px] text-emerald-500/90">/credits</code>). Gesammelte
          Übersicht der Katalog-Medien mit Namensnennung — dieselben Angaben stehen unter dem
          jeweiligen Medium im Workout und im Übungs-Detail.
        </p>
      </div>

      {sections.length === 0 ? (
        <p className="text-sm text-neutral-500">
          Aktuell sind keine Drittanbieter-Bildnachweise mit Namensnennung hinterlegt.
        </p>
      ) : (
        <ul className="space-y-8 list-none p-0 m-0">
          {sections.map((section) => (
            <li key={section.id}>
              <h2 className="text-base font-medium text-emerald-400/95 mb-3">{section.name}</h2>
              <ul className="space-y-3 list-none p-0 m-0">
                {section.media.map((m) => {
                  const cm = toClientExerciseMedia(m);
                  if (!cm) return null;
                  return (
                    <li
                      key={m.id}
                      className="rounded-xl border border-neutral-800 bg-neutral-900/40 px-3 py-2.5"
                    >
                      <p className="text-[10px] uppercase tracking-wide text-neutral-500 mb-1.5">
                        {kindLabel(m.kind)}
                      </p>
                      <ExerciseMediaAttribution media={cm} embedded />
                    </li>
                  );
                })}
              </ul>
            </li>
          ))}
        </ul>
      )}

      <section
        className="pt-8 mt-2 border-t border-neutral-800"
        aria-labelledby="credits-sources-overview"
      >
        <h2
          id="credits-sources-overview"
          className="text-sm font-medium text-neutral-300 mb-2"
        >
          Verwendete Bildquellen
        </h2>
        {imageSourcesOverview.length === 0 ? (
          <p className="text-sm text-neutral-500">
            Keine Quellenbezeichnungen hinterlegt (`attributionSource` an Medien oder
            `imageSourceName` an der Übung).
          </p>
        ) : (
          <ul className="list-disc list-inside text-sm text-neutral-400 space-y-1 pl-0.5">
            {imageSourcesOverview.map((src) => (
              <li key={src}>{src}</li>
            ))}
          </ul>
        )}
      </section>

      <section
        className="pt-6 border-t border-neutral-800"
        aria-labelledby="credits-attribution-where"
      >
        <h2
          id="credits-attribution-where"
          className="text-sm font-medium text-neutral-300 mb-2"
        >
          Wo ist Attribution nötig?
        </h2>
        <ul className="text-sm text-neutral-400 space-y-2.5 list-none p-0 m-0">
          <li>
            <span className="text-neutral-500">Pflicht-Namensnennung (Medien): </span>
            {countMediaAttributionRequired === 0 ? (
              <>kein anzeigbares Medium mit </>
            ) : (
              <>
                {countMediaAttributionRequired}{" "}
                {countMediaAttributionRequired === 1 ? "Medium" : "Medien"} mit{" "}
              </>
            )}
            <code className="text-neutral-400/90 text-[13px]">
              CLEARED_ATTRIBUTION_REQUIRED
            </code>
            {countMediaAttributionRequired > 0 ? (
              <> (siehe Liste oben).</>
            ) : (
              <> (Credits-Liste leer).</>
            )}
          </li>
          <li>
            <span className="text-neutral-500">Ohne Pflicht-Credits, aber nutzbar: </span>
            {countMediaNoAttributionNeeded === 0 ? (
              <>kein anzeigbares Medium mit </>
            ) : (
              <>
                {countMediaNoAttributionNeeded}{" "}
                {countMediaNoAttributionNeeded === 1 ? "Medium" : "Medien"} mit{" "}
              </>
            )}
            <code className="text-neutral-400/90 text-[13px]">
              CLEARED_NO_ATTRIBUTION_NEEDED
            </code>
            .
          </li>
          <li>
            <span className="text-neutral-500">Übungs-Politik </span>
            <code className="text-neutral-400/90 text-[13px]">imageAttributionRequired</code>
            <span className="text-neutral-500">: </span>
            {exerciseNamesPolicy.length === 0 ? (
              <>bei keiner Übung gesetzt.</>
            ) : (
              <>
                ja für: {exerciseNamesPolicy.join(", ")}.
              </>
            )}
          </li>
        </ul>
      </section>
    </div>
  );
}
