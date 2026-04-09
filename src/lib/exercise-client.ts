import type { Exercise } from "@prisma/client";

/**
 * Explizite Kopie für RSC → Client (keine Prisma-Proxies / versteckte Felder).
 * Exercise hat keine Datumsfelder; Arrays werden geklont.
 */
export function exerciseForClientComponent(ex: Exercise): Exercise {
  return {
    id: ex.id,
    name: ex.name,
    slug: ex.slug,
    description: ex.description,
    difficulty: ex.difficulty,
    exerciseType: ex.exerciseType,
    equipment: [...ex.equipment],
    primaryMuscles: [...ex.primaryMuscles],
    secondaryMuscles: [...ex.secondaryMuscles],
    cautionPainZones: [...ex.cautionPainZones],
    repMin: ex.repMin,
    repMax: ex.repMax,
    defaultSets: ex.defaultSets,
    defaultRestSec: ex.defaultRestSec,
    isTimeBased: ex.isTimeBased,
    defaultDurationSec: ex.defaultDurationSec,
    contraindicationNote: ex.contraindicationNote,
    imageAttributionRequired: ex.imageAttributionRequired,
    imageAuthor: ex.imageAuthor,
    imageSourceName: ex.imageSourceName,
    imageSourceUrl: ex.imageSourceUrl,
    imageLicense: ex.imageLicense,
    imageAttributionText: ex.imageAttributionText,
  };
}
