/**
 * Katalog-Seed: Übungen + ExerciseMedia (einheitlicher Platzhalter bis Stock-Bilder).
 * Lokal: `npm run db:seed` — Produktion: gebündeltes `seed.run.cjs` via Docker-Entrypoint.
 */
import { PrismaClient } from "@prisma/client";
import { CATALOG_EXERCISES } from "./exercise-catalog";

const prisma = new PrismaClient();

function exercisePayload(
  e: (typeof CATALOG_EXERCISES)[number],
): Omit<(typeof CATALOG_EXERCISES)[number], "media"> & {
  contraindicationNote: null;
  imageAttributionRequired: boolean;
  imageAuthor: null;
  imageSourceName: null;
  imageSourceUrl: null;
  imageLicense: null;
  imageAttributionText: null;
} {
  const {
    media: _m,
    imageAttributionRequired,
    ...rest
  } = e as (typeof CATALOG_EXERCISES)[number] & {
    imageAttributionRequired?: boolean;
  };
  return {
    ...rest,
    contraindicationNote: null,
    imageAttributionRequired: imageAttributionRequired ?? false,
    imageAuthor: null,
    imageSourceName: null,
    imageSourceUrl: null,
    imageLicense: null,
    imageAttributionText: null,
  };
}

async function main() {
  for (const entry of CATALOG_EXERCISES) {
    const { media } = entry;
    const data = exercisePayload(entry);
    const row = await prisma.exercise.upsert({
      where: { slug: entry.slug },
      create: data,
      update: data,
    });

    if (media?.length) {
      await prisma.exerciseMedia.deleteMany({ where: { exerciseId: row.id } });
      for (let i = 0; i < media.length; i++) {
        const m = media[i];
        await prisma.exerciseMedia.create({
          data: {
            exerciseId: row.id,
            kind: m.kind,
            url: m.url,
            alt: m.alt,
            sortOrder: m.sortOrder ?? i,
            license: m.license,
            origin: m.origin,
            attributionText: m.attributionText ?? null,
            attributionAuthor: null,
            attributionSource: m.attributionSource,
            attributionLicenseType: null,
            attributionUsageHint: null,
            attributionOriginalUrl: null,
            attributionUrl: null,
            provenanceRecordedAt: new Date(),
            internalProvenanceNote: "Katalog-Seed (prisma/seed.ts)",
          },
        });
      }
    } else {
      await prisma.exerciseMedia.deleteMany({ where: { exerciseId: row.id } });
    }
  }
  console.log(`Seeded ${CATALOG_EXERCISES.length} exercises (mit Medien wo gesetzt).`);
}

async function run() {
  try {
    await main();
  } catch (e) {
    console.error(e);
    process.exitCode = 1;
  } finally {
    await prisma.$disconnect();
  }
  if (process.exitCode) process.exit(process.exitCode);
}

void run();
