/**
 * Katalog-Seed: Übungen. ExerciseMedia wird geleert.
 * Demonstrationsbilder liegen als Dateien unter public/exercise-frames/ (siehe data/exercise-image-map.json), nicht in der Datenbank.
 * free-exercise-db-Fotos werden nicht geseedet.
 * Lokal: `npm run db:seed` — Produktion: gebündeltes `seed.run.cjs` via Docker-Entrypoint.
 */
import { PrismaClient } from "@prisma/client";
import type { CatalogExercise } from "./exercise-catalog";
import { CATALOG_EXERCISES } from "./exercise-catalog";
import { BULK_CATALOG_EXERCISES } from "./exercise-catalog-bulk";

const prisma = new PrismaClient();

const ALL_CATALOG_EXERCISES: CatalogExercise[] = [
  ...CATALOG_EXERCISES,
  ...BULK_CATALOG_EXERCISES,
];

function exercisePayload(e: CatalogExercise) {
  const { imageAttributionRequired, ...rest } = e;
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
  await prisma.exerciseMedia.deleteMany({});
  for (const entry of ALL_CATALOG_EXERCISES) {
    const data = exercisePayload(entry);
    await prisma.exercise.upsert({
      where: { slug: entry.slug },
      create: data,
      update: data,
    });
  }
  console.log(`Seeded ${ALL_CATALOG_EXERCISES.length} exercises (Medien entfernt).`);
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
