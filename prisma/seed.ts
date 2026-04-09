/**
 * Katalog-Pre-Generation (Seed): Basis-Übungen für lokale/staging-DBs.
 * Optionale Bild-/Attribution-Metadaten auf Exercise-Ebene — siehe docs/MEDIA-ATTRIBUTION.md (F).
 */
import {
  PrismaClient,
  TrainingLevel,
  ExerciseType,
  EquipmentTag,
  MuscleGroup,
  PainZone,
} from "@prisma/client";

const prisma = new PrismaClient();

type Ex = {
  name: string;
  slug: string;
  description: string;
  difficulty: TrainingLevel;
  exerciseType: ExerciseType;
  equipment: EquipmentTag[];
  primaryMuscles: MuscleGroup[];
  secondaryMuscles: MuscleGroup[];
  cautionPainZones: PainZone[];
  repMin?: number;
  repMax?: number;
  defaultSets: number;
  defaultRestSec: number;
  isTimeBased: boolean;
  defaultDurationSec?: number | null;
  /** Policy-Hinweis: Medien-Attribution für diese Übung relevant (Metadaten). */
  imageAttributionRequired?: boolean;
  imageAuthor?: string | null;
  imageSourceName?: string | null;
  imageSourceUrl?: string | null;
  imageLicense?: string | null;
  imageAttributionText?: string | null;
};

function exerciseSeedPayload(e: Ex) {
  return {
    ...e,
    contraindicationNote: null as string | null,
    imageAttributionRequired: e.imageAttributionRequired ?? false,
    imageAuthor: e.imageAuthor ?? null,
    imageSourceName: e.imageSourceName ?? null,
    imageSourceUrl: e.imageSourceUrl ?? null,
    imageLicense: e.imageLicense ?? null,
    imageAttributionText: e.imageAttributionText ?? null,
  };
}

const exercises: Ex[] = [
  {
    name: "Liegestütze",
    slug: "push-ups",
    description: "Oberkörper auf Zehenspitzen und Händen, Körper gestreckt, Brust Richtung Boden.",
    difficulty: "BEGINNER",
    exerciseType: "STRENGTH",
    equipment: ["NONE"],
    primaryMuscles: ["CHEST"],
    secondaryMuscles: ["TRICEPS", "CORE_ABS"],
    cautionPainZones: ["WRIST", "SHOULDER"],
    repMin: 8,
    repMax: 20,
    defaultSets: 3,
    defaultRestSec: 60,
    isTimeBased: false,
  },
  {
    name: "Kniebeuge (Air Squat)",
    slug: "air-squat",
    description: "Füße schulterbreit, Knie nach außen, Hüfte zurück, Oberschenkel parallel.",
    difficulty: "BEGINNER",
    exerciseType: "STRENGTH",
    equipment: ["NONE"],
    primaryMuscles: ["QUADS", "GLUTES"],
    secondaryMuscles: ["HAMSTRINGS"],
    cautionPainZones: ["KNEE", "HIP"],
    repMin: 10,
    repMax: 25,
    defaultSets: 3,
    defaultRestSec: 75,
    isTimeBased: false,
  },
  {
    name: "Plank",
    slug: "plank",
    description: "Unterarmstütz, Körper gestreckt, Spannung im Rumpf.",
    difficulty: "BEGINNER",
    exerciseType: "CORE",
    equipment: ["NONE"],
    primaryMuscles: ["CORE_ABS"],
    secondaryMuscles: ["SHOULDERS"],
    cautionPainZones: ["LOWER_BACK", "WRIST"],
    defaultSets: 3,
    defaultRestSec: 45,
    isTimeBased: true,
    defaultDurationSec: 40,
  },
  {
    name: "Kurzhantel Kurzhantelrudern",
    slug: "dumbbell-row",
    description: "Ein Arm auf Bank, andere zieht Hantel zur Hüfte, Ellenbogen eng.",
    difficulty: "LIGHT_INTERMEDIATE",
    exerciseType: "STRENGTH",
    equipment: ["DUMBBELL", "BENCH"],
    primaryMuscles: ["BACK"],
    secondaryMuscles: ["BICEPS"],
    cautionPainZones: ["LOWER_BACK"],
    repMin: 8,
    repMax: 15,
    defaultSets: 3,
    defaultRestSec: 90,
    isTimeBased: false,
  },
  {
    name: "Kurzhantel Schulterdrücken",
    slug: "dumbbell-shoulder-press",
    description: "Sitzend oder stehend, Hanteln von Schulter nach oben drücken.",
    difficulty: "LIGHT_INTERMEDIATE",
    exerciseType: "STRENGTH",
    equipment: ["DUMBBELL"],
    primaryMuscles: ["SHOULDERS"],
    secondaryMuscles: ["TRICEPS"],
    cautionPainZones: ["SHOULDER", "NECK"],
    repMin: 8,
    repMax: 12,
    defaultSets: 3,
    defaultRestSec: 75,
    isTimeBased: false,
  },
  {
    name: "Rumänisches Kreuzheben (Kurzhanteln)",
    slug: "romanian-deadlift-dumbbell",
    description: "Leicht gebeugte Knie, Hüfte schieben, Hanteln entlang der Beine.",
    difficulty: "INTERMEDIATE",
    exerciseType: "STRENGTH",
    equipment: ["DUMBBELL"],
    primaryMuscles: ["HAMSTRINGS", "GLUTES"],
    secondaryMuscles: ["BACK"],
    cautionPainZones: ["LOWER_BACK", "KNEE", "HIP"],
    repMin: 8,
    repMax: 12,
    defaultSets: 3,
    defaultRestSec: 90,
    isTimeBased: false,
  },
  {
    name: "Langhantel Bankdrücken",
    slug: "barbell-bench-press",
    description: "Standard Bankdrücken mit kontrollierter Bewegung.",
    difficulty: "INTERMEDIATE",
    exerciseType: "STRENGTH",
    equipment: ["BARBELL", "BENCH"],
    primaryMuscles: ["CHEST"],
    secondaryMuscles: ["TRICEPS", "SHOULDERS"],
    cautionPainZones: ["SHOULDER", "WRIST"],
    repMin: 5,
    repMax: 10,
    defaultSets: 4,
    defaultRestSec: 120,
    isTimeBased: false,
  },
  {
    name: "Klimmzug",
    slug: "pull-up",
    description: "Griff über Schulterbreit, Körper anheben bis Kinn über Stange.",
    difficulty: "INTERMEDIATE",
    exerciseType: "STRENGTH",
    equipment: ["PULLUP_BAR"],
    primaryMuscles: ["BACK"],
    secondaryMuscles: ["BICEPS"],
    cautionPainZones: ["SHOULDER", "ELBOW"],
    repMin: 3,
    repMax: 12,
    defaultSets: 3,
    defaultRestSec: 120,
    isTimeBased: false,
  },
  {
    name: "Kettlebell Swing",
    slug: "kettlebell-swing",
    description: "Hüftstoß, Kettlebell schwingt auf Brusthöhe, Arme locker.",
    difficulty: "INTERMEDIATE",
    exerciseType: "STRENGTH",
    equipment: ["KETTLEBELL"],
    primaryMuscles: ["GLUTES", "HAMSTRINGS"],
    secondaryMuscles: ["BACK", "CORE_ABS"],
    cautionPainZones: ["LOWER_BACK", "SHOULDER"],
    repMin: 10,
    repMax: 20,
    defaultSets: 3,
    defaultRestSec: 75,
    isTimeBased: false,
  },
  {
    name: "Widerstandsband Face Pull",
    slug: "band-face-pull",
    description: "Band auf Brusthöhe, ziehen zum Gesicht, externe Rotation.",
    difficulty: "BEGINNER",
    exerciseType: "REHAB",
    equipment: ["RESISTANCE_BAND"],
    primaryMuscles: ["SHOULDERS", "BACK"],
    secondaryMuscles: [],
    cautionPainZones: ["SHOULDER", "NECK"],
    repMin: 12,
    repMax: 20,
    defaultSets: 3,
    defaultRestSec: 45,
    isTimeBased: false,
  },
  {
    name: "Unterarmstütz seitlich",
    slug: "side-plank",
    description: "Seitlich stützen, Hüfte hoch, Körper in Linie.",
    difficulty: "BEGINNER",
    exerciseType: "CORE",
    equipment: ["NONE"],
    primaryMuscles: ["CORE_ABS"],
    secondaryMuscles: ["SHOULDERS"],
    cautionPainZones: ["SHOULDER", "WRIST", "LOWER_BACK"],
    defaultSets: 2,
    defaultRestSec: 45,
    isTimeBased: true,
    defaultDurationSec: 30,
  },
  {
    name: "Ausfallschritt",
    slug: "lunge",
    description: "Schritt nach vorne, hinteres Knie fast am Boden, Oberkörper aufrecht.",
    difficulty: "BEGINNER",
    exerciseType: "STRENGTH",
    equipment: ["NONE"],
    primaryMuscles: ["QUADS", "GLUTES"],
    secondaryMuscles: ["HAMSTRINGS"],
    cautionPainZones: ["KNEE", "HIP"],
    repMin: 8,
    repMax: 16,
    defaultSets: 3,
    defaultRestSec: 60,
    isTimeBased: false,
  },
  {
    name: "Mobility Katze-Kuh",
    slug: "cat-cow",
    description: "Im Vierfüßlerstand Wirbelsäule rund und hohl durchbewegen.",
    difficulty: "BEGINNER",
    exerciseType: "MOBILITY",
    equipment: ["MAT"],
    primaryMuscles: ["CORE_ABS"],
    secondaryMuscles: ["BACK"],
    cautionPainZones: ["LOWER_BACK", "NECK"],
    defaultSets: 2,
    defaultRestSec: 30,
    isTimeBased: true,
    defaultDurationSec: 60,
  },
  {
    name: "Seilspringen",
    slug: "jump-rope",
    description: "Leicht auf den Fußballen, regelmäßige Sprünge.",
    difficulty: "BEGINNER",
    exerciseType: "CARDIO",
    equipment: ["OTHER"],
    primaryMuscles: ["CARDIO_SYSTEM", "CALVES"],
    secondaryMuscles: [],
    cautionPainZones: ["ANKLE", "KNEE"],
    defaultSets: 4,
    defaultRestSec: 45,
    isTimeBased: true,
    defaultDurationSec: 45,
  },
  {
    name: "Beinheben liegend",
    slug: "lying-leg-raises",
    description: "Rückenlage, Beine gestreckt anheben, Rücken flach.",
    difficulty: "BEGINNER",
    exerciseType: "CORE",
    equipment: ["NONE"],
    primaryMuscles: ["CORE_ABS"],
    secondaryMuscles: ["GLUTES"],
    cautionPainZones: ["LOWER_BACK", "HIP"],
    repMin: 10,
    repMax: 20,
    defaultSets: 3,
    defaultRestSec: 45,
    isTimeBased: false,
  },
];

async function main() {
  for (const e of exercises) {
    const data = exerciseSeedPayload(e);
    await prisma.exercise.upsert({
      where: { slug: e.slug },
      create: data,
      update: data,
    });
  }
  console.log(`Seeded ${exercises.length} exercises`);
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e);
    process.exit(1);
  });
