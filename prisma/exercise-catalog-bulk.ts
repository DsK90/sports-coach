/**
 * Zusätzlicher Übungskatalog. Generiert durch scripts/generate-bulk-catalog.mjs
 * Bilder nur über data/exercise-image-map.json, und nur wenn die Datei freigegeben ist.
 */
import type { CatalogExercise } from "./exercise-catalog";

export const BULK_CATALOG_EXERCISES: CatalogExercise[] = [
  {
    "name": "Laufen auf der Stelle",
    "slug": "bulk-march-in-place",
    "description": "Leichtes Joggen auf der Stelle, weiche Landung, aufrechter Oberkörper.",
    "difficulty": "BEGINNER",
    "exerciseType": "MOBILITY",
    "equipment": [
      "NONE"
    ],
    "primaryMuscles": [
      "CARDIO_SYSTEM"
    ],
    "secondaryMuscles": [
      "QUADS",
      "CALVES"
    ],
    "cautionPainZones": [
      "KNEE",
      "ANKLE"
    ],
    "defaultSets": 2,
    "defaultRestSec": 15,
    "isTimeBased": true,
    "defaultDurationSec": 45,
    "repMin": 6,
    "repMax": 12
  },
  {
    "name": "Schulterkreisen vorwärts",
    "slug": "bulk-shoulder-circles-forward",
    "description": "Arme zur Seite, Kreise nach vorne — klein beginnen, dann größer.",
    "difficulty": "BEGINNER",
    "exerciseType": "MOBILITY",
    "equipment": [
      "NONE"
    ],
    "primaryMuscles": [
      "SHOULDERS"
    ],
    "secondaryMuscles": [
      "BACK"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "NECK"
    ],
    "defaultSets": 2,
    "defaultRestSec": 15,
    "isTimeBased": true,
    "defaultDurationSec": 40,
    "repMin": 6,
    "repMax": 12
  },
  {
    "name": "Schulterkreisen rückwärts",
    "slug": "bulk-shoulder-circles-backward",
    "description": "Wie vorwärts, Kreise nach hinten.",
    "difficulty": "BEGINNER",
    "exerciseType": "MOBILITY",
    "equipment": [
      "NONE"
    ],
    "primaryMuscles": [
      "SHOULDERS"
    ],
    "secondaryMuscles": [
      "BACK"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "NECK"
    ],
    "defaultSets": 2,
    "defaultRestSec": 15,
    "isTimeBased": true,
    "defaultDurationSec": 40,
    "repMin": 6,
    "repMax": 12
  },
  {
    "name": "Armkreisen groß",
    "slug": "bulk-arm-circles-large",
    "description": "Arme gestreckt, große Kreise — Schultern warm werden lassen.",
    "difficulty": "BEGINNER",
    "exerciseType": "MOBILITY",
    "equipment": [
      "NONE"
    ],
    "primaryMuscles": [
      "SHOULDERS"
    ],
    "secondaryMuscles": [
      "CHEST",
      "BACK"
    ],
    "cautionPainZones": [
      "SHOULDER"
    ],
    "defaultSets": 2,
    "defaultRestSec": 15,
    "isTimeBased": true,
    "defaultDurationSec": 40,
    "repMin": 6,
    "repMax": 12
  },
  {
    "name": "Ellenbogen-Kreisen",
    "slug": "bulk-elbow-circles-mobility",
    "description": "Hände auf Schultern, Ellbogenkreise.",
    "difficulty": "BEGINNER",
    "exerciseType": "MOBILITY",
    "equipment": [
      "NONE"
    ],
    "primaryMuscles": [
      "SHOULDERS"
    ],
    "secondaryMuscles": [
      "CHEST"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "ELBOW"
    ],
    "defaultSets": 2,
    "defaultRestSec": 15,
    "isTimeBased": true,
    "defaultDurationSec": 35,
    "repMin": 6,
    "repMax": 12
  },
  {
    "name": "Handgelenk-Flow",
    "slug": "bulk-wrist-flow-mobility",
    "description": "Kreisen und Beugen — vor Liegestützen / Stütz.",
    "difficulty": "BEGINNER",
    "exerciseType": "MOBILITY",
    "equipment": [
      "NONE"
    ],
    "primaryMuscles": [
      "FOREARMS"
    ],
    "secondaryMuscles": [],
    "cautionPainZones": [
      "WRIST"
    ],
    "defaultSets": 2,
    "defaultRestSec": 15,
    "isTimeBased": true,
    "defaultDurationSec": 35,
    "repMin": 6,
    "repMax": 12
  },
  {
    "name": "Hüftkreisen stehend",
    "slug": "bulk-hip-circles-standing",
    "description": "Hände in die Hüften, Becken-Kreise.",
    "difficulty": "BEGINNER",
    "exerciseType": "MOBILITY",
    "equipment": [
      "NONE"
    ],
    "primaryMuscles": [
      "GLUTES"
    ],
    "secondaryMuscles": [
      "HAMSTRINGS"
    ],
    "cautionPainZones": [
      "HIP",
      "LOWER_BACK"
    ],
    "defaultSets": 2,
    "defaultRestSec": 15,
    "isTimeBased": true,
    "defaultDurationSec": 40,
    "repMin": 6,
    "repMax": 12
  },
  {
    "name": "Einbein-Hüftpendel",
    "slug": "bulk-hip-pendulum-hold",
    "description": "Festhalten, freies Bein vor/zurück schwingen.",
    "difficulty": "BEGINNER",
    "exerciseType": "MOBILITY",
    "equipment": [
      "NONE"
    ],
    "primaryMuscles": [
      "GLUTES"
    ],
    "secondaryMuscles": [
      "HAMSTRINGS"
    ],
    "cautionPainZones": [
      "HIP",
      "KNEE"
    ],
    "defaultSets": 2,
    "defaultRestSec": 15,
    "isTimeBased": true,
    "defaultDurationSec": 35,
    "repMin": 6,
    "repMax": 12
  },
  {
    "name": "T-Spine an der Wand",
    "slug": "bulk-t-spine-wall-cat-cow",
    "description": "Hände an Wand, Brustwirbelsäule rund und hohl.",
    "difficulty": "BEGINNER",
    "exerciseType": "MOBILITY",
    "equipment": [
      "NONE"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "CORE_ABS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "WRIST",
      "LOWER_BACK"
    ],
    "defaultSets": 2,
    "defaultRestSec": 15,
    "isTimeBased": true,
    "defaultDurationSec": 45,
    "repMin": 6,
    "repMax": 12
  },
  {
    "name": "Thoracic Rotation stehend",
    "slug": "bulk-t-spine-twist-standing",
    "description": "Oberkörperdrehung ohne Hüft-Mitschwung.",
    "difficulty": "BEGINNER",
    "exerciseType": "MOBILITY",
    "equipment": [
      "NONE"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "SHOULDERS"
    ],
    "cautionPainZones": [
      "LOWER_BACK",
      "NECK"
    ],
    "defaultSets": 2,
    "defaultRestSec": 15,
    "isTimeBased": true,
    "defaultDurationSec": 40,
    "repMin": 6,
    "repMax": 12
  },
  {
    "name": "Waden-Pumpen (langsam)",
    "slug": "bulk-calf-pump-slow",
    "description": "Fersen heben und senken — ohne Sprung.",
    "difficulty": "BEGINNER",
    "exerciseType": "MOBILITY",
    "equipment": [
      "NONE"
    ],
    "primaryMuscles": [
      "CALVES"
    ],
    "secondaryMuscles": [
      "QUADS"
    ],
    "cautionPainZones": [
      "ANKLE",
      "KNEE"
    ],
    "defaultSets": 2,
    "defaultRestSec": 15,
    "isTimeBased": true,
    "defaultDurationSec": 40,
    "repMin": 6,
    "repMax": 12
  },
  {
    "name": "Fersen-Zehen-Gang",
    "slug": "bulk-heel-toe-walk",
    "description": "Kurz auf Zehen, kurz auf Fersen gehen.",
    "difficulty": "BEGINNER",
    "exerciseType": "MOBILITY",
    "equipment": [
      "NONE"
    ],
    "primaryMuscles": [
      "CALVES"
    ],
    "secondaryMuscles": [
      "QUADS"
    ],
    "cautionPainZones": [
      "ANKLE"
    ],
    "defaultSets": 2,
    "defaultRestSec": 15,
    "isTimeBased": true,
    "defaultDurationSec": 45,
    "repMin": 6,
    "repMax": 12
  },
  {
    "name": "Side Bend stehend",
    "slug": "bulk-side-bend-standing",
    "description": "Seitneigung mit langem Arm — beidseitig.",
    "difficulty": "BEGINNER",
    "exerciseType": "MOBILITY",
    "equipment": [
      "NONE"
    ],
    "primaryMuscles": [
      "CORE_ABS"
    ],
    "secondaryMuscles": [
      "QUADS"
    ],
    "cautionPainZones": [
      "LOWER_BACK"
    ],
    "defaultSets": 2,
    "defaultRestSec": 15,
    "isTimeBased": true,
    "defaultDurationSec": 40,
    "repMin": 6,
    "repMax": 12
  },
  {
    "name": "Quadruped Rocking",
    "slug": "bulk-quadruped-rock",
    "description": "Auf Händen/Knien, Becken wiegen.",
    "difficulty": "BEGINNER",
    "exerciseType": "MOBILITY",
    "equipment": [
      "MAT"
    ],
    "primaryMuscles": [
      "GLUTES"
    ],
    "secondaryMuscles": [
      "BACK"
    ],
    "cautionPainZones": [
      "WRIST",
      "KNEE"
    ],
    "defaultSets": 2,
    "defaultRestSec": 15,
    "isTimeBased": true,
    "defaultDurationSec": 45,
    "repMin": 6,
    "repMax": 12
  },
  {
    "name": "Brustwirbelsäule über Stuhl",
    "slug": "bulk-thoracic-extension-chair",
    "description": "Unterarme auf Lehne, Brust öffnen.",
    "difficulty": "BEGINNER",
    "exerciseType": "MOBILITY",
    "equipment": [
      "OTHER"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "SHOULDERS"
    ],
    "cautionPainZones": [
      "NECK",
      "LOWER_BACK"
    ],
    "defaultSets": 2,
    "defaultRestSec": 15,
    "isTimeBased": true,
    "defaultDurationSec": 40,
    "repMin": 6,
    "repMax": 12
  },
  {
    "name": "Adduktoren Side Lean",
    "slug": "bulk-adductor-lean-side",
    "description": "Weiter Stand, Gewicht seitlich — innere Oberschenkel spüren.",
    "difficulty": "BEGINNER",
    "exerciseType": "MOBILITY",
    "equipment": [
      "NONE"
    ],
    "primaryMuscles": [
      "QUADS"
    ],
    "secondaryMuscles": [
      "HAMSTRINGS",
      "GLUTES"
    ],
    "cautionPainZones": [
      "HIP",
      "KNEE"
    ],
    "defaultSets": 2,
    "defaultRestSec": 15,
    "isTimeBased": true,
    "defaultDurationSec": 40,
    "repMin": 6,
    "repMax": 12
  },
  {
    "name": "Schulterblatt Wand-Y",
    "slug": "bulk-scap-wall-y-slide",
    "description": "Rücken an Wand, Arme in Y, Schulterblätter aktiv.",
    "difficulty": "BEGINNER",
    "exerciseType": "MOBILITY",
    "equipment": [
      "NONE"
    ],
    "primaryMuscles": [
      "SHOULDERS"
    ],
    "secondaryMuscles": [
      "BACK"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "NECK"
    ],
    "defaultSets": 2,
    "defaultRestSec": 15,
    "isTimeBased": true,
    "defaultDurationSec": 45,
    "repMin": 6,
    "repMax": 12
  },
  {
    "name": "Unterarm Strecker-Dehnung",
    "slug": "bulk-forearm-extensor-stretch",
    "description": "Arm gestreckt, Handfläche nach unten, sanfter Zug.",
    "difficulty": "BEGINNER",
    "exerciseType": "MOBILITY",
    "equipment": [
      "NONE"
    ],
    "primaryMuscles": [
      "FOREARMS"
    ],
    "secondaryMuscles": [],
    "cautionPainZones": [
      "ELBOW",
      "WRIST"
    ],
    "defaultSets": 2,
    "defaultRestSec": 15,
    "isTimeBased": true,
    "defaultDurationSec": 35,
    "repMin": 6,
    "repMax": 12
  },
  {
    "name": "Unterarm Beuger-Dehnung",
    "slug": "bulk-forearm-flexor-stretch",
    "description": "Finger zur Brust ziehen, Ellbogen lang.",
    "difficulty": "BEGINNER",
    "exerciseType": "MOBILITY",
    "equipment": [
      "NONE"
    ],
    "primaryMuscles": [
      "FOREARMS"
    ],
    "secondaryMuscles": [],
    "cautionPainZones": [
      "WRIST",
      "ELBOW"
    ],
    "defaultSets": 2,
    "defaultRestSec": 15,
    "isTimeBased": true,
    "defaultDurationSec": 35,
    "repMin": 6,
    "repMax": 12
  },
  {
    "name": "Knöchelkreisen",
    "slug": "bulk-ankle-circles-bulk",
    "description": "Bein leicht anheben, Kreise mit dem Fuß.",
    "difficulty": "BEGINNER",
    "exerciseType": "MOBILITY",
    "equipment": [
      "NONE"
    ],
    "primaryMuscles": [
      "CALVES"
    ],
    "secondaryMuscles": [],
    "cautionPainZones": [
      "ANKLE"
    ],
    "defaultSets": 2,
    "defaultRestSec": 15,
    "isTimeBased": true,
    "defaultDurationSec": 30,
    "repMin": 6,
    "repMax": 12
  },
  {
    "name": "Kniebeugen ohne Gewicht (Tempo)",
    "slug": "bulk-air-squat-tempo-warmup",
    "description": "Langsame Kniebeugen zur Aktivierung — ohne Ermüdung.",
    "difficulty": "BEGINNER",
    "exerciseType": "MOBILITY",
    "equipment": [
      "NONE"
    ],
    "primaryMuscles": [
      "QUADS"
    ],
    "secondaryMuscles": [
      "GLUTES",
      "HAMSTRINGS"
    ],
    "cautionPainZones": [
      "KNEE",
      "HIP"
    ],
    "defaultSets": 2,
    "defaultRestSec": 15,
    "isTimeBased": true,
    "defaultDurationSec": 45,
    "repMin": 6,
    "repMax": 12
  },
  {
    "name": "Rumpf-Rotation mit Stock",
    "slug": "bulk-stick-rotation-warmup",
    "description": "Stock vor der Brust, Hüfte ruhig, Oberkörper drehen.",
    "difficulty": "BEGINNER",
    "exerciseType": "MOBILITY",
    "equipment": [
      "OTHER"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "CORE_ABS"
    ],
    "cautionPainZones": [
      "LOWER_BACK"
    ],
    "defaultSets": 2,
    "defaultRestSec": 15,
    "isTimeBased": true,
    "defaultDurationSec": 40,
    "repMin": 6,
    "repMax": 12
  },
  {
    "name": "Side Step Shuffle (leicht)",
    "slug": "bulk-side-shuffle-light",
    "description": "Kleine seitliche Schritte — niedrige Intensität.",
    "difficulty": "BEGINNER",
    "exerciseType": "CARDIO",
    "equipment": [
      "NONE"
    ],
    "primaryMuscles": [
      "CARDIO_SYSTEM"
    ],
    "secondaryMuscles": [
      "QUADS",
      "GLUTES"
    ],
    "cautionPainZones": [
      "KNEE",
      "ANKLE"
    ],
    "defaultSets": 2,
    "defaultRestSec": 10,
    "isTimeBased": true,
    "defaultDurationSec": 35,
    "repMin": 20,
    "repMax": 45
  },
  {
    "name": "Boxer Shuffle",
    "slug": "bulk-boxer-shuffle",
    "description": "Leichtes Wiegen auf den Füßen, locker in den Knien.",
    "difficulty": "BEGINNER",
    "exerciseType": "CARDIO",
    "equipment": [
      "NONE"
    ],
    "primaryMuscles": [
      "CARDIO_SYSTEM"
    ],
    "secondaryMuscles": [
      "CALVES"
    ],
    "cautionPainZones": [
      "ANKLE",
      "KNEE"
    ],
    "defaultSets": 2,
    "defaultRestSec": 10,
    "isTimeBased": true,
    "defaultDurationSec": 40,
    "repMin": 20,
    "repMax": 45
  },
  {
    "name": "Seilspringen (langsam)",
    "slug": "bulk-jump-rope-easy-bulk",
    "description": "Niedrige Sprunghöhe, locker in den Handgelenken.",
    "difficulty": "BEGINNER",
    "exerciseType": "CARDIO",
    "equipment": [
      "NONE"
    ],
    "primaryMuscles": [
      "CARDIO_SYSTEM"
    ],
    "secondaryMuscles": [
      "CALVES",
      "FOREARMS"
    ],
    "cautionPainZones": [
      "ANKLE",
      "WRIST"
    ],
    "defaultSets": 2,
    "defaultRestSec": 10,
    "isTimeBased": true,
    "defaultDurationSec": 40,
    "repMin": 20,
    "repMax": 45
  },
  {
    "name": "Step-Touch",
    "slug": "bulk-step-touch-cardio",
    "description": "Seitlicher Schritt, Fuß zusammen — Rhythmus finden.",
    "difficulty": "BEGINNER",
    "exerciseType": "CARDIO",
    "equipment": [
      "NONE"
    ],
    "primaryMuscles": [
      "CARDIO_SYSTEM"
    ],
    "secondaryMuscles": [
      "QUADS"
    ],
    "cautionPainZones": [
      "KNEE",
      "HIP"
    ],
    "defaultSets": 2,
    "defaultRestSec": 10,
    "isTimeBased": true,
    "defaultDurationSec": 40,
    "repMin": 20,
    "repMax": 45
  },
  {
    "name": "Schrägbankdrücken (Langhantel)",
    "slug": "bulk-bb-incline-bench",
    "description": "Schrägbankdrücken mit Langhantel: Technik vor Last, Spotter/Safety wo nötig.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL",
      "BENCH"
    ],
    "primaryMuscles": [
      "CHEST"
    ],
    "secondaryMuscles": [
      "SHOULDERS",
      "TRICEPS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "WRIST",
      "CHEST"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 120,
    "isTimeBased": false
  },
  {
    "name": "Negativbankdrücken (Langhantel)",
    "slug": "bulk-bb-decline-bench",
    "description": "Negativbankdrücken mit Langhantel: Technik vor Last, Spotter/Safety wo nötig.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL",
      "BENCH"
    ],
    "primaryMuscles": [
      "CHEST"
    ],
    "secondaryMuscles": [
      "SHOULDERS",
      "TRICEPS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "WRIST"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 120,
    "isTimeBased": false
  },
  {
    "name": "Enges Bankdrücken (Langhantel)",
    "slug": "bulk-bb-close-grip-bench",
    "description": "Enges Bankdrücken mit Langhantel: Technik vor Last, Spotter/Safety wo nötig.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL",
      "BENCH"
    ],
    "primaryMuscles": [
      "TRICEPS"
    ],
    "secondaryMuscles": [
      "CHEST",
      "SHOULDERS"
    ],
    "cautionPainZones": [
      "ELBOW",
      "WRIST"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 120,
    "isTimeBased": false
  },
  {
    "name": "Pause-Bankdrücken (Langhantel)",
    "slug": "bulk-bb-pause-bench",
    "description": "Pause-Bankdrücken mit Langhantel: Technik vor Last, Spotter/Safety wo nötig.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL",
      "BENCH"
    ],
    "primaryMuscles": [
      "CHEST"
    ],
    "secondaryMuscles": [
      "SHOULDERS",
      "TRICEPS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "CHEST"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 120,
    "isTimeBased": false
  },
  {
    "name": "JM Press (Langhantel)",
    "slug": "bulk-bb-jm-press",
    "description": "JM Press mit Langhantel: Technik vor Last, Spotter/Safety wo nötig.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL",
      "BENCH"
    ],
    "primaryMuscles": [
      "TRICEPS"
    ],
    "secondaryMuscles": [
      "SHOULDERS"
    ],
    "cautionPainZones": [
      "ELBOW",
      "WRIST"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Skullcrusher liegend (Langhantel)",
    "slug": "bulk-bb-skull-lying",
    "description": "Skullcrusher liegend mit Langhantel: Technik vor Last, Spotter/Safety wo nötig.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL",
      "BENCH"
    ],
    "primaryMuscles": [
      "TRICEPS"
    ],
    "secondaryMuscles": [
      "SHOULDERS"
    ],
    "cautionPainZones": [
      "ELBOW"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 75,
    "isTimeBased": false
  },
  {
    "name": "Stehendes Schulterdrücken (Langhantel)",
    "slug": "bulk-bb-overhead-press-standing",
    "description": "Stehendes Schulterdrücken mit Langhantel: Technik vor Last, Spotter/Safety wo nötig.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "SHOULDERS"
    ],
    "secondaryMuscles": [
      "TRICEPS",
      "CORE_ABS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "LOWER_BACK"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 120,
    "isTimeBased": false
  },
  {
    "name": "Sitzendes Schulterdrücken (Langhantel)",
    "slug": "bulk-bb-overhead-press-seated",
    "description": "Sitzendes Schulterdrücken mit Langhantel: Technik vor Last, Spotter/Safety wo nötig.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "SHOULDERS"
    ],
    "secondaryMuscles": [
      "TRICEPS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "NECK"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 105,
    "isTimeBased": false
  },
  {
    "name": "Schulterdrücken Hinterkopf (leicht) (Langhantel)",
    "slug": "bulk-bb-behind-neck-press-light",
    "description": "Schulterdrücken Hinterkopf (leicht) mit Langhantel: Technik vor Last, Spotter/Safety wo nötig.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "SHOULDERS"
    ],
    "secondaryMuscles": [
      "TRICEPS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "NECK"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 105,
    "isTimeBased": false
  },
  {
    "name": "Bizepscurl (Langhantel)",
    "slug": "bulk-bb-curl",
    "description": "Bizepscurl mit Langhantel: Technik vor Last, Spotter/Safety wo nötig.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "BICEPS"
    ],
    "secondaryMuscles": [
      "FOREARMS"
    ],
    "cautionPainZones": [
      "ELBOW",
      "WRIST"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 75,
    "isTimeBased": false
  },
  {
    "name": "Bizepscurl breit (Langhantel)",
    "slug": "bulk-bb-curl-wide",
    "description": "Bizepscurl breit mit Langhantel: Technik vor Last, Spotter/Safety wo nötig.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "BICEPS"
    ],
    "secondaryMuscles": [
      "FOREARMS"
    ],
    "cautionPainZones": [
      "WRIST",
      "ELBOW"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 75,
    "isTimeBased": false
  },
  {
    "name": "Bizepscurl eng (Langhantel)",
    "slug": "bulk-bb-curl-narrow",
    "description": "Bizepscurl eng mit Langhantel: Technik vor Last, Spotter/Safety wo nötig.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "BICEPS"
    ],
    "secondaryMuscles": [
      "FOREARMS"
    ],
    "cautionPainZones": [
      "ELBOW"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 75,
    "isTimeBased": false
  },
  {
    "name": "Vorgebeugtes Rudern (Langhantel)",
    "slug": "bulk-bb-bent-over-row",
    "description": "Vorgebeugtes Rudern mit Langhantel: Technik vor Last, Spotter/Safety wo nötig.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "BICEPS",
      "FOREARMS"
    ],
    "cautionPainZones": [
      "LOWER_BACK",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 120,
    "isTimeBased": false
  },
  {
    "name": "Rudern Untergriff (Langhantel)",
    "slug": "bulk-bb-underhand-row",
    "description": "Rudern Untergriff mit Langhantel: Technik vor Last, Spotter/Safety wo nötig.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "BICEPS"
    ],
    "cautionPainZones": [
      "LOWER_BACK",
      "ELBOW"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 120,
    "isTimeBased": false
  },
  {
    "name": "Yates-Rudern (Langhantel)",
    "slug": "bulk-bb-yates-row",
    "description": "Yates-Rudern mit Langhantel: Technik vor Last, Spotter/Safety wo nötig.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "BICEPS"
    ],
    "cautionPainZones": [
      "LOWER_BACK",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 105,
    "isTimeBased": false
  },
  {
    "name": "T-Bar Rudern (Langhantel)",
    "slug": "bulk-bb-t-bar-row",
    "description": "T-Bar Rudern mit Langhantel: Technik vor Last, Spotter/Safety wo nötig.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL",
      "OTHER"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "BICEPS"
    ],
    "cautionPainZones": [
      "LOWER_BACK"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 105,
    "isTimeBased": false
  },
  {
    "name": "Kreuzheben Sumo (Langhantel)",
    "slug": "bulk-bb-deadlift-sumo",
    "description": "Kreuzheben Sumo mit Langhantel: Technik vor Last, Spotter/Safety wo nötig.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "GLUTES"
    ],
    "secondaryMuscles": [
      "QUADS",
      "HAMSTRINGS",
      "BACK"
    ],
    "cautionPainZones": [
      "LOWER_BACK",
      "KNEE"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 150,
    "isTimeBased": false
  },
  {
    "name": "Rumänisches Kreuzheben (Langhantel)",
    "slug": "bulk-bb-rdl-classic",
    "description": "Rumänisches Kreuzheben mit Langhantel: Technik vor Last, Spotter/Safety wo nötig.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "HAMSTRINGS"
    ],
    "secondaryMuscles": [
      "GLUTES",
      "BACK"
    ],
    "cautionPainZones": [
      "LOWER_BACK",
      "HIP"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 120,
    "isTimeBased": false
  },
  {
    "name": "Rack Pull (Langhantel)",
    "slug": "bulk-bb-rack-pull-partial",
    "description": "Rack Pull mit Langhantel: Technik vor Last, Spotter/Safety wo nötig.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "GLUTES",
      "HAMSTRINGS"
    ],
    "cautionPainZones": [
      "LOWER_BACK"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 120,
    "isTimeBased": false
  },
  {
    "name": "Front Squat (Langhantel)",
    "slug": "bulk-bb-front-squat",
    "description": "Front Squat mit Langhantel: Technik vor Last, Spotter/Safety wo nötig.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "QUADS"
    ],
    "secondaryMuscles": [
      "GLUTES",
      "CORE_ABS"
    ],
    "cautionPainZones": [
      "KNEE",
      "WRIST",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 150,
    "isTimeBased": false
  },
  {
    "name": "High-Bar Back Squat (Langhantel)",
    "slug": "bulk-bb-high-bar-squat",
    "description": "High-Bar Back Squat mit Langhantel: Technik vor Last, Spotter/Safety wo nötig.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "QUADS"
    ],
    "secondaryMuscles": [
      "GLUTES",
      "CORE_ABS"
    ],
    "cautionPainZones": [
      "KNEE",
      "LOWER_BACK"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 150,
    "isTimeBased": false
  },
  {
    "name": "Low-Bar Back Squat (Langhantel)",
    "slug": "bulk-bb-low-bar-squat",
    "description": "Low-Bar Back Squat mit Langhantel: Technik vor Last, Spotter/Safety wo nötig.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "GLUTES"
    ],
    "secondaryMuscles": [
      "QUADS",
      "BACK"
    ],
    "cautionPainZones": [
      "KNEE",
      "SHOULDER",
      "LOWER_BACK"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 150,
    "isTimeBased": false
  },
  {
    "name": "Box Squat (Langhantel)",
    "slug": "bulk-bb-box-squat",
    "description": "Box Squat mit Langhantel: Technik vor Last, Spotter/Safety wo nötig.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "GLUTES"
    ],
    "secondaryMuscles": [
      "QUADS"
    ],
    "cautionPainZones": [
      "KNEE",
      "HIP"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 135,
    "isTimeBased": false
  },
  {
    "name": "Pin Squat (Langhantel)",
    "slug": "bulk-bb-pin-squat",
    "description": "Pin Squat mit Langhantel: Technik vor Last, Spotter/Safety wo nötig.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "QUADS"
    ],
    "secondaryMuscles": [
      "GLUTES"
    ],
    "cautionPainZones": [
      "KNEE",
      "LOWER_BACK"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 135,
    "isTimeBased": false
  },
  {
    "name": "Anderson Squat (Langhantel)",
    "slug": "bulk-bb-anderson-squat",
    "description": "Anderson Squat mit Langhantel: Technik vor Last, Spotter/Safety wo nötig.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "QUADS"
    ],
    "secondaryMuscles": [
      "GLUTES"
    ],
    "cautionPainZones": [
      "KNEE",
      "LOWER_BACK"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 135,
    "isTimeBased": false
  },
  {
    "name": "Overhead Squat (leicht) (Langhantel)",
    "slug": "bulk-bb-overhead-squat",
    "description": "Overhead Squat (leicht) mit Langhantel: Technik vor Last, Spotter/Safety wo nötig.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "QUADS"
    ],
    "secondaryMuscles": [
      "SHOULDERS",
      "CORE_ABS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "WRIST",
      "KNEE"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 150,
    "isTimeBased": false
  },
  {
    "name": "Zercher Squat (Langhantel)",
    "slug": "bulk-bb-zercher-squat",
    "description": "Zercher Squat mit Langhantel: Technik vor Last, Spotter/Safety wo nötig.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "QUADS"
    ],
    "secondaryMuscles": [
      "GLUTES",
      "CORE_ABS"
    ],
    "cautionPainZones": [
      "ELBOW",
      "LOWER_BACK"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 135,
    "isTimeBased": false
  },
  {
    "name": "Hip Thrust (Langhantel)",
    "slug": "bulk-bb-hip-thrust",
    "description": "Hip Thrust mit Langhantel: Technik vor Last, Spotter/Safety wo nötig.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "GLUTES"
    ],
    "secondaryMuscles": [
      "HAMSTRINGS",
      "CORE_ABS"
    ],
    "cautionPainZones": [
      "HIP",
      "LOWER_BACK"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 105,
    "isTimeBased": false
  },
  {
    "name": "Glute Bridge geladen (Langhantel)",
    "slug": "bulk-bb-glute-bridge",
    "description": "Glute Bridge geladen mit Langhantel: Technik vor Last, Spotter/Safety wo nötig.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "GLUTES"
    ],
    "secondaryMuscles": [
      "HAMSTRINGS"
    ],
    "cautionPainZones": [
      "HIP",
      "LOWER_BACK"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Landmine Drücken einarmig (Langhantel)",
    "slug": "bulk-bb-landmine-press-single",
    "description": "Landmine Drücken einarmig mit Langhantel: Technik vor Last, Spotter/Safety wo nötig.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL",
      "OTHER"
    ],
    "primaryMuscles": [
      "SHOULDERS"
    ],
    "secondaryMuscles": [
      "CORE_ABS",
      "TRICEPS"
    ],
    "cautionPainZones": [
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Landmine Rudern (Langhantel)",
    "slug": "bulk-bb-landmine-row",
    "description": "Landmine Rudern mit Langhantel: Technik vor Last, Spotter/Safety wo nötig.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL",
      "OTHER"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "BICEPS"
    ],
    "cautionPainZones": [
      "LOWER_BACK"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Wadenheben stehend (Langhantel)",
    "slug": "bulk-bb-calf-standing",
    "description": "Wadenheben stehend mit Langhantel: Technik vor Last, Spotter/Safety wo nötig.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "CALVES"
    ],
    "secondaryMuscles": [
      "QUADS"
    ],
    "cautionPainZones": [
      "ANKLE",
      "KNEE"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 75,
    "isTimeBased": false
  },
  {
    "name": "Wadenheben sitzend (Langhantel)",
    "slug": "bulk-bb-calf-seated",
    "description": "Wadenheben sitzend mit Langhantel: Technik vor Last, Spotter/Safety wo nötig.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "CALVES"
    ],
    "secondaryMuscles": [],
    "cautionPainZones": [
      "KNEE",
      "ANKLE"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 75,
    "isTimeBased": false
  },
  {
    "name": "Shrugs (Langhantel)",
    "slug": "bulk-bb-shrug",
    "description": "Shrugs mit Langhantel: Technik vor Last, Spotter/Safety wo nötig.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "FOREARMS"
    ],
    "cautionPainZones": [
      "NECK",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 75,
    "isTimeBased": false
  },
  {
    "name": "Upright Row (Langhantel)",
    "slug": "bulk-bb-upright-row",
    "description": "Upright Row mit Langhantel: Technik vor Last, Spotter/Safety wo nötig.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "SHOULDERS"
    ],
    "secondaryMuscles": [
      "BICEPS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "WRIST"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 75,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Schrägbankdrücken",
    "slug": "bulk-db-incline-press",
    "description": "Kurzhantel: Schrägbankdrücken.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL",
      "BENCH"
    ],
    "primaryMuscles": [
      "CHEST"
    ],
    "secondaryMuscles": [
      "SHOULDERS",
      "TRICEPS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "WRIST"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 105,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Fliegende",
    "slug": "bulk-db-fly-flat",
    "description": "Kurzhantel: Fliegende.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL",
      "BENCH"
    ],
    "primaryMuscles": [
      "CHEST"
    ],
    "secondaryMuscles": [
      "SHOULDERS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "CHEST"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 75,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Schrägfliegen",
    "slug": "bulk-db-fly-incline",
    "description": "Kurzhantel: Schrägfliegen.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL",
      "BENCH"
    ],
    "primaryMuscles": [
      "CHEST"
    ],
    "secondaryMuscles": [
      "SHOULDERS"
    ],
    "cautionPainZones": [
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 75,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Pullover",
    "slug": "bulk-db-pullover",
    "description": "Kurzhantel: Pullover.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL",
      "BENCH"
    ],
    "primaryMuscles": [
      "CHEST"
    ],
    "secondaryMuscles": [
      "BACK",
      "TRICEPS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "ELBOW"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Einarmiges Rudern",
    "slug": "bulk-db-one-arm-row",
    "description": "Kurzhantel: Einarmiges Rudern.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL",
      "BENCH"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "BICEPS"
    ],
    "cautionPainZones": [
      "LOWER_BACK"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Kniebeuge Goblet",
    "slug": "bulk-db-goblet-squat-db",
    "description": "Kurzhantel: Kniebeuge Goblet.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "QUADS"
    ],
    "secondaryMuscles": [
      "GLUTES",
      "CORE_ABS"
    ],
    "cautionPainZones": [
      "KNEE",
      "WRIST"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Ausfallschritt gehend",
    "slug": "bulk-db-walking-lunge-db",
    "description": "Kurzhantel: Ausfallschritt gehend.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "QUADS"
    ],
    "secondaryMuscles": [
      "GLUTES"
    ],
    "cautionPainZones": [
      "KNEE",
      "HIP"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Bulgarian Split Squat",
    "slug": "bulk-db-bss-db",
    "description": "Kurzhantel: Bulgarian Split Squat.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "QUADS"
    ],
    "secondaryMuscles": [
      "GLUTES"
    ],
    "cautionPainZones": [
      "KNEE",
      "HIP"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 105,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Rumänisches Kreuzheben",
    "slug": "bulk-db-rdl-db",
    "description": "Kurzhantel: Rumänisches Kreuzheben.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "HAMSTRINGS"
    ],
    "secondaryMuscles": [
      "GLUTES",
      "BACK"
    ],
    "cautionPainZones": [
      "LOWER_BACK",
      "HIP"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Stiff Leg Deadlift",
    "slug": "bulk-db-sldl-db",
    "description": "Kurzhantel: Stiff Leg Deadlift.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "HAMSTRINGS"
    ],
    "secondaryMuscles": [
      "BACK"
    ],
    "cautionPainZones": [
      "LOWER_BACK",
      "HIP"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Schulterdrücken Arnold",
    "slug": "bulk-db-arnold-press-db",
    "description": "Kurzhantel: Schulterdrücken Arnold.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "SHOULDERS"
    ],
    "secondaryMuscles": [
      "TRICEPS"
    ],
    "cautionPainZones": [
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Schulterdrücken neutral",
    "slug": "bulk-db-neutral-press-db",
    "description": "Kurzhantel: Schulterdrücken neutral.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "SHOULDERS"
    ],
    "secondaryMuscles": [
      "TRICEPS"
    ],
    "cautionPainZones": [
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Seitheben leicht angestellt",
    "slug": "bulk-db-lateral-raise-lean-db",
    "description": "Kurzhantel: Seitheben leicht angestellt.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "SHOULDERS"
    ],
    "secondaryMuscles": [],
    "cautionPainZones": [
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 60,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Frontheben abwechselnd",
    "slug": "bulk-db-front-raise-alt-db",
    "description": "Kurzhantel: Frontheben abwechselnd.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "SHOULDERS"
    ],
    "secondaryMuscles": [
      "CHEST"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "NECK"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 60,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Rear Delt Fly gebückt",
    "slug": "bulk-db-rear-delt-fly-db",
    "description": "Kurzhantel: Rear Delt Fly gebückt.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "SHOULDERS"
    ],
    "secondaryMuscles": [
      "BACK"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "LOWER_BACK"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 75,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Shrugs Kurzhantel",
    "slug": "bulk-db-shrug-db",
    "description": "Kurzhantel: Shrugs Kurzhantel.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "FOREARMS"
    ],
    "cautionPainZones": [
      "NECK",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 75,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Hammercurls",
    "slug": "bulk-db-hammer-curl-db",
    "description": "Kurzhantel: Hammercurls.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "BICEPS"
    ],
    "secondaryMuscles": [
      "FOREARMS"
    ],
    "cautionPainZones": [
      "ELBOW",
      "WRIST"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 60,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Konzentrationscurls",
    "slug": "bulk-db-concentration-curl-db",
    "description": "Kurzhantel: Konzentrationscurls.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "BICEPS"
    ],
    "secondaryMuscles": [],
    "cautionPainZones": [
      "ELBOW"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 60,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Preacher Curl einarmig",
    "slug": "bulk-db-preacher-curl-single-db",
    "description": "Kurzhantel: Preacher Curl einarmig.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "BICEPS"
    ],
    "secondaryMuscles": [],
    "cautionPainZones": [
      "ELBOW"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 60,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Trizeps Kickback",
    "slug": "bulk-db-kickback-tricep-db",
    "description": "Kurzhantel: Trizeps Kickback.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "TRICEPS"
    ],
    "secondaryMuscles": [],
    "cautionPainZones": [
      "ELBOW",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 60,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Trizeps Überkopf einarmig",
    "slug": "bulk-db-oh-tricep-single-db",
    "description": "Kurzhantel: Trizeps Überkopf einarmig.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "TRICEPS"
    ],
    "secondaryMuscles": [
      "SHOULDERS"
    ],
    "cautionPainZones": [
      "ELBOW",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 75,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Wadenheben einbeinig",
    "slug": "bulk-db-single-leg-calf-db",
    "description": "Kurzhantel: Wadenheben einbeinig.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "CALVES"
    ],
    "secondaryMuscles": [],
    "cautionPainZones": [
      "ANKLE",
      "KNEE"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 60,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Farmer Walk",
    "slug": "bulk-db-farmer-walk-db",
    "description": "Kurzhantel: Farmer Walk.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "FOREARMS"
    ],
    "secondaryMuscles": [
      "BACK",
      "CORE_ABS"
    ],
    "cautionPainZones": [
      "WRIST",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Suitcase Carry",
    "slug": "bulk-db-suitcase-carry-db",
    "description": "Kurzhantel: Suitcase Carry.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "CORE_ABS"
    ],
    "secondaryMuscles": [
      "FOREARMS"
    ],
    "cautionPainZones": [
      "LOWER_BACK"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Renegade Row (leicht)",
    "slug": "bulk-db-renegade-row-db",
    "description": "Kurzhantel: Renegade Row (leicht).",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "CORE_ABS",
      "BICEPS"
    ],
    "cautionPainZones": [
      "WRIST",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Man Maker (leicht)",
    "slug": "bulk-db-man-maker-db",
    "description": "Kurzhantel: Man Maker (leicht).",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "FULL_BODY"
    ],
    "secondaryMuscles": [
      "CHEST",
      "BACK"
    ],
    "cautionPainZones": [
      "WRIST",
      "SHOULDER",
      "KNEE"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 120,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Devil Press Kurzhantel",
    "slug": "bulk-db-devil-press-db",
    "description": "Kurzhantel: Devil Press Kurzhantel.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "FULL_BODY"
    ],
    "secondaryMuscles": [
      "SHOULDERS",
      "QUADS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "WRIST",
      "KNEE"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 120,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Thruster Kurzhantel",
    "slug": "bulk-db-thruster-db",
    "description": "Kurzhantel: Thruster Kurzhantel.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "QUADS"
    ],
    "secondaryMuscles": [
      "SHOULDERS",
      "GLUTES"
    ],
    "cautionPainZones": [
      "KNEE",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 120,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Swing ein Kurzhantel",
    "slug": "bulk-db-single-db-swing",
    "description": "Kurzhantel: Swing ein Kurzhantel.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "GLUTES"
    ],
    "secondaryMuscles": [
      "HAMSTRINGS",
      "CORE_ABS"
    ],
    "cautionPainZones": [
      "LOWER_BACK",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 75,
    "isTimeBased": false
  },
  {
    "name": "Kabel Crossover hoch",
    "slug": "bulk-cab-crossover-high",
    "description": "Kabelzug: Crossover hoch, gleichmäßiger Widerstand.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "CABLE"
    ],
    "primaryMuscles": [
      "CHEST"
    ],
    "secondaryMuscles": [
      "SHOULDERS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "CHEST"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 75,
    "isTimeBased": false
  },
  {
    "name": "Kabel Crossover tief",
    "slug": "bulk-cab-crossover-low",
    "description": "Kabelzug: Crossover tief, gleichmäßiger Widerstand.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "CABLE"
    ],
    "primaryMuscles": [
      "CHEST"
    ],
    "secondaryMuscles": [
      "SHOULDERS"
    ],
    "cautionPainZones": [
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 75,
    "isTimeBased": false
  },
  {
    "name": "Kabel Rudern sitzend eng",
    "slug": "bulk-cab-seated-row-close",
    "description": "Kabelzug: Rudern sitzend eng, gleichmäßiger Widerstand.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "CABLE"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "BICEPS"
    ],
    "cautionPainZones": [
      "LOWER_BACK",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 75,
    "isTimeBased": false
  },
  {
    "name": "Kabel Latzug breit",
    "slug": "bulk-cab-lat-pulldown-wide",
    "description": "Kabelzug: Latzug breit, gleichmäßiger Widerstand.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "CABLE"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "BICEPS"
    ],
    "cautionPainZones": [
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 75,
    "isTimeBased": false
  },
  {
    "name": "Kabel Latzug eng",
    "slug": "bulk-cab-lat-pulldown-close",
    "description": "Kabelzug: Latzug eng, gleichmäßiger Widerstand.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "CABLE"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "BICEPS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "ELBOW"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 75,
    "isTimeBased": false
  },
  {
    "name": "Kabel Straight-Arm Pulldown",
    "slug": "bulk-cab-straight-arm-pulldown",
    "description": "Kabelzug: Straight-Arm Pulldown, gleichmäßiger Widerstand.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "CABLE"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "TRICEPS"
    ],
    "cautionPainZones": [
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 75,
    "isTimeBased": false
  },
  {
    "name": "Kabel Face Pull Kabel",
    "slug": "bulk-cab-face-pull-cable",
    "description": "Kabelzug: Face Pull Kabel, gleichmäßiger Widerstand.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "CABLE"
    ],
    "primaryMuscles": [
      "SHOULDERS"
    ],
    "secondaryMuscles": [
      "BACK"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "NECK"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 75,
    "isTimeBased": false
  },
  {
    "name": "Kabel Seil Trizeps drücken",
    "slug": "bulk-cab-rope-pushdown",
    "description": "Kabelzug: Seil Trizeps drücken, gleichmäßiger Widerstand.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "CABLE"
    ],
    "primaryMuscles": [
      "TRICEPS"
    ],
    "secondaryMuscles": [],
    "cautionPainZones": [
      "ELBOW"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 75,
    "isTimeBased": false
  },
  {
    "name": "Kabel Overhead Trizeps Kabel",
    "slug": "bulk-cab-oh-tricep-cable",
    "description": "Kabelzug: Overhead Trizeps Kabel, gleichmäßiger Widerstand.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "CABLE"
    ],
    "primaryMuscles": [
      "TRICEPS"
    ],
    "secondaryMuscles": [
      "SHOULDERS"
    ],
    "cautionPainZones": [
      "ELBOW"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 75,
    "isTimeBased": false
  },
  {
    "name": "Kabel Bizepscurl Kabel niedrig",
    "slug": "bulk-cab-curl-low-cable",
    "description": "Kabelzug: Bizepscurl Kabel niedrig, gleichmäßiger Widerstand.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "CABLE"
    ],
    "primaryMuscles": [
      "BICEPS"
    ],
    "secondaryMuscles": [],
    "cautionPainZones": [
      "ELBOW"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 75,
    "isTimeBased": false
  },
  {
    "name": "Kabel Bizepscurl Kabel hoch",
    "slug": "bulk-cab-curl-high-cable",
    "description": "Kabelzug: Bizepscurl Kabel hoch, gleichmäßiger Widerstand.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "CABLE"
    ],
    "primaryMuscles": [
      "BICEPS"
    ],
    "secondaryMuscles": [],
    "cautionPainZones": [
      "ELBOW",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 75,
    "isTimeBased": false
  },
  {
    "name": "Kabel Woodchop hoch-niedrig",
    "slug": "bulk-cab-woodchop-down",
    "description": "Kabelzug: Woodchop hoch-niedrig, gleichmäßiger Widerstand.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "CABLE"
    ],
    "primaryMuscles": [
      "CORE_ABS"
    ],
    "secondaryMuscles": [
      "SHOULDERS"
    ],
    "cautionPainZones": [
      "LOWER_BACK",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 75,
    "isTimeBased": false
  },
  {
    "name": "Kabel Woodchop niedrig-hoch",
    "slug": "bulk-cab-woodchop-up",
    "description": "Kabelzug: Woodchop niedrig-hoch, gleichmäßiger Widerstand.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "CABLE"
    ],
    "primaryMuscles": [
      "CORE_ABS"
    ],
    "secondaryMuscles": [
      "SHOULDERS"
    ],
    "cautionPainZones": [
      "LOWER_BACK"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 75,
    "isTimeBased": false
  },
  {
    "name": "Kabel Pallof Press Kabel",
    "slug": "bulk-cab-pallof-cable",
    "description": "Kabelzug: Pallof Press Kabel, gleichmäßiger Widerstand.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "CABLE"
    ],
    "primaryMuscles": [
      "CORE_ABS"
    ],
    "secondaryMuscles": [],
    "cautionPainZones": [
      "SHOULDER",
      "HIP"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 75,
    "isTimeBased": false
  },
  {
    "name": "Kabel Hip Abduction Kabel",
    "slug": "bulk-cab-hip-abduction-cable",
    "description": "Kabelzug: Hip Abduction Kabel, gleichmäßiger Widerstand.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "CABLE"
    ],
    "primaryMuscles": [
      "GLUTES"
    ],
    "secondaryMuscles": [],
    "cautionPainZones": [
      "HIP",
      "KNEE"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 75,
    "isTimeBased": false
  },
  {
    "name": "Kabel Kickback Gesäß Kabel",
    "slug": "bulk-cab-glute-kickback-cable",
    "description": "Kabelzug: Kickback Gesäß Kabel, gleichmäßiger Widerstand.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "CABLE"
    ],
    "primaryMuscles": [
      "GLUTES"
    ],
    "secondaryMuscles": [
      "HAMSTRINGS"
    ],
    "cautionPainZones": [
      "HIP",
      "LOWER_BACK"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 75,
    "isTimeBased": false
  },
  {
    "name": "Kabel Kniebeuge mit Kabel (Zack)",
    "slug": "bulk-cab-goblet-cable-squat",
    "description": "Kabelzug: Kniebeuge mit Kabel (Zack), gleichmäßiger Widerstand.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "CABLE"
    ],
    "primaryMuscles": [
      "QUADS"
    ],
    "secondaryMuscles": [
      "GLUTES"
    ],
    "cautionPainZones": [
      "KNEE"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 75,
    "isTimeBased": false
  },
  {
    "name": "Kabel Ausfallschritt Kabel",
    "slug": "bulk-cab-lunge-cable",
    "description": "Kabelzug: Ausfallschritt Kabel, gleichmäßiger Widerstand.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "CABLE"
    ],
    "primaryMuscles": [
      "QUADS"
    ],
    "secondaryMuscles": [
      "GLUTES"
    ],
    "cautionPainZones": [
      "KNEE",
      "HIP"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 75,
    "isTimeBased": false
  },
  {
    "name": "Kabel Rotation Stehen Kabel",
    "slug": "bulk-cab-rotation-stand-cable",
    "description": "Kabelzug: Rotation Stehen Kabel, gleichmäßiger Widerstand.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "CABLE"
    ],
    "primaryMuscles": [
      "CORE_ABS"
    ],
    "secondaryMuscles": [
      "SHOULDERS"
    ],
    "cautionPainZones": [
      "LOWER_BACK",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 75,
    "isTimeBased": false
  },
  {
    "name": "Kettlebell Goblet Squat",
    "slug": "bulk-kb-goblet-squat-kb",
    "description": "Kettlebell: Goblet Squat, Hüfte und Griff sicher.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "KETTLEBELL"
    ],
    "primaryMuscles": [
      "QUADS"
    ],
    "secondaryMuscles": [
      "GLUTES",
      "CORE_ABS"
    ],
    "cautionPainZones": [
      "WRIST",
      "KNEE"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kettlebell Turkish Get-Up (Teil)",
    "slug": "bulk-kb-tgu-segment-kb",
    "description": "Kettlebell: Turkish Get-Up (Teil), Hüfte und Griff sicher.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "KETTLEBELL"
    ],
    "primaryMuscles": [
      "SHOULDERS"
    ],
    "secondaryMuscles": [
      "CORE_ABS",
      "GLUTES"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "WRIST",
      "KNEE"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 120,
    "isTimeBased": false
  },
  {
    "name": "Kettlebell Clean",
    "slug": "bulk-kb-clean-kb",
    "description": "Kettlebell: Clean, Hüfte und Griff sicher.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "KETTLEBELL"
    ],
    "primaryMuscles": [
      "GLUTES"
    ],
    "secondaryMuscles": [
      "BACK",
      "SHOULDERS"
    ],
    "cautionPainZones": [
      "WRIST",
      "LOWER_BACK"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kettlebell Snatch einarmig",
    "slug": "bulk-kb-snatch-single-kb",
    "description": "Kettlebell: Snatch einarmig, Hüfte und Griff sicher.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "KETTLEBELL"
    ],
    "primaryMuscles": [
      "SHOULDERS"
    ],
    "secondaryMuscles": [
      "GLUTES",
      "BACK"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "WRIST",
      "KNEE"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 120,
    "isTimeBased": false
  },
  {
    "name": "Kettlebell Push Press",
    "slug": "bulk-kb-push-press-kb",
    "description": "Kettlebell: Push Press, Hüfte und Griff sicher.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "KETTLEBELL"
    ],
    "primaryMuscles": [
      "SHOULDERS"
    ],
    "secondaryMuscles": [
      "QUADS",
      "TRICEPS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "LOWER_BACK"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kettlebell Front Squat zwei KB",
    "slug": "bulk-kb-front-squat-double-kb",
    "description": "Kettlebell: Front Squat zwei KB, Hüfte und Griff sicher.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "KETTLEBELL"
    ],
    "primaryMuscles": [
      "QUADS"
    ],
    "secondaryMuscles": [
      "GLUTES",
      "CORE_ABS"
    ],
    "cautionPainZones": [
      "WRIST",
      "KNEE"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 105,
    "isTimeBased": false
  },
  {
    "name": "Kettlebell Military Press ein KB",
    "slug": "bulk-kb-military-press-kb",
    "description": "Kettlebell: Military Press ein KB, Hüfte und Griff sicher.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "KETTLEBELL"
    ],
    "primaryMuscles": [
      "SHOULDERS"
    ],
    "secondaryMuscles": [
      "TRICEPS"
    ],
    "cautionPainZones": [
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kettlebell Windmill",
    "slug": "bulk-kb-windmill-kb",
    "description": "Kettlebell: Windmill, Hüfte und Griff sicher.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "KETTLEBELL"
    ],
    "primaryMuscles": [
      "CORE_ABS"
    ],
    "secondaryMuscles": [
      "SHOULDERS",
      "HAMSTRINGS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "HIP",
      "LOWER_BACK"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kettlebell Figure-8",
    "slug": "bulk-kb-figure-eight-kb",
    "description": "Kettlebell: Figure-8, Hüfte und Griff sicher.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "KETTLEBELL"
    ],
    "primaryMuscles": [
      "GLUTES"
    ],
    "secondaryMuscles": [
      "CORE_ABS"
    ],
    "cautionPainZones": [
      "KNEE",
      "HIP"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 75,
    "isTimeBased": false
  },
  {
    "name": "Kettlebell Deadlift Sumo KB",
    "slug": "bulk-kb-sumo-deadlift-kb",
    "description": "Kettlebell: Deadlift Sumo KB, Hüfte und Griff sicher.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "KETTLEBELL"
    ],
    "primaryMuscles": [
      "GLUTES"
    ],
    "secondaryMuscles": [
      "QUADS",
      "BACK"
    ],
    "cautionPainZones": [
      "LOWER_BACK",
      "KNEE"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 105,
    "isTimeBased": false
  },
  {
    "name": "Kettlebell Bent Row KB",
    "slug": "bulk-kb-bent-row-kb",
    "description": "Kettlebell: Bent Row KB, Hüfte und Griff sicher.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "KETTLEBELL"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "BICEPS"
    ],
    "cautionPainZones": [
      "LOWER_BACK"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kettlebell Gorilla Row",
    "slug": "bulk-kb-gorilla-row-kb",
    "description": "Kettlebell: Gorilla Row, Hüfte und Griff sicher.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "KETTLEBELL"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "BICEPS",
      "CORE_ABS"
    ],
    "cautionPainZones": [
      "LOWER_BACK"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kettlebell Goblet March",
    "slug": "bulk-kb-goblet-march-kb",
    "description": "Kettlebell: Goblet March, Hüfte und Griff sicher.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "KETTLEBELL"
    ],
    "primaryMuscles": [
      "QUADS"
    ],
    "secondaryMuscles": [
      "CORE_ABS"
    ],
    "cautionPainZones": [
      "KNEE",
      "HIP"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 60,
    "isTimeBased": false
  },
  {
    "name": "Kettlebell Halos",
    "slug": "bulk-kb-halos-kb",
    "description": "Kettlebell: Halos, Hüfte und Griff sicher.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "KETTLEBELL"
    ],
    "primaryMuscles": [
      "SHOULDERS"
    ],
    "secondaryMuscles": [
      "CORE_ABS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "NECK"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 60,
    "isTimeBased": false
  },
  {
    "name": "Kettlebell Around the Body",
    "slug": "bulk-kb-around-body-kb",
    "description": "Kettlebell: Around the Body, Hüfte und Griff sicher.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "KETTLEBELL"
    ],
    "primaryMuscles": [
      "CORE_ABS"
    ],
    "secondaryMuscles": [
      "SHOULDERS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "WRIST"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 60,
    "isTimeBased": false
  },
  {
    "name": "Band Mooring Squat",
    "slug": "bulk-band-squat-band",
    "description": "Widerstandsband: Mooring Squat.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "RESISTANCE_BAND"
    ],
    "primaryMuscles": [
      "QUADS"
    ],
    "secondaryMuscles": [
      "GLUTES"
    ],
    "cautionPainZones": [
      "KNEE",
      "HIP"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 60,
    "isTimeBased": false
  },
  {
    "name": "Band Chest Press stehend",
    "slug": "bulk-band-chest-press-band",
    "description": "Widerstandsband: Chest Press stehend.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "RESISTANCE_BAND"
    ],
    "primaryMuscles": [
      "CHEST"
    ],
    "secondaryMuscles": [
      "SHOULDERS"
    ],
    "cautionPainZones": [
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 60,
    "isTimeBased": false
  },
  {
    "name": "Band Rudern mit Band",
    "slug": "bulk-band-row-band-double",
    "description": "Widerstandsband: Rudern mit Band.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "RESISTANCE_BAND"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "BICEPS"
    ],
    "cautionPainZones": [
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 60,
    "isTimeBased": false
  },
  {
    "name": "Band Face Pull Band",
    "slug": "bulk-band-face-pull-band",
    "description": "Widerstandsband: Face Pull Band.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "RESISTANCE_BAND"
    ],
    "primaryMuscles": [
      "SHOULDERS"
    ],
    "secondaryMuscles": [
      "BACK"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "NECK"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 60,
    "isTimeBased": false
  },
  {
    "name": "Band Monster Walk",
    "slug": "bulk-band-monster-walk-band",
    "description": "Widerstandsband: Monster Walk.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "RESISTANCE_BAND"
    ],
    "primaryMuscles": [
      "GLUTES"
    ],
    "secondaryMuscles": [
      "QUADS"
    ],
    "cautionPainZones": [
      "KNEE",
      "HIP"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 60,
    "isTimeBased": false
  },
  {
    "name": "Band Klappmesser Kick",
    "slug": "bulk-band-kickback-glute-band",
    "description": "Widerstandsband: Klappmesser Kick.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "RESISTANCE_BAND"
    ],
    "primaryMuscles": [
      "GLUTES"
    ],
    "secondaryMuscles": [
      "HAMSTRINGS"
    ],
    "cautionPainZones": [
      "HIP",
      "LOWER_BACK"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 60,
    "isTimeBased": false
  },
  {
    "name": "Band Trizeps Extension über Kopf",
    "slug": "bulk-band-oh-tricep-band",
    "description": "Widerstandsband: Trizeps Extension über Kopf.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "RESISTANCE_BAND"
    ],
    "primaryMuscles": [
      "TRICEPS"
    ],
    "secondaryMuscles": [
      "SHOULDERS"
    ],
    "cautionPainZones": [
      "ELBOW"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 60,
    "isTimeBased": false
  },
  {
    "name": "Band Bizepscurl Band",
    "slug": "bulk-band-curl-band-stand",
    "description": "Widerstandsband: Bizepscurl Band.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "RESISTANCE_BAND"
    ],
    "primaryMuscles": [
      "BICEPS"
    ],
    "secondaryMuscles": [],
    "cautionPainZones": [
      "ELBOW"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 60,
    "isTimeBased": false
  },
  {
    "name": "Band Seitheben Band",
    "slug": "bulk-band-lateral-band",
    "description": "Widerstandsband: Seitheben Band.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "RESISTANCE_BAND"
    ],
    "primaryMuscles": [
      "SHOULDERS"
    ],
    "secondaryMuscles": [],
    "cautionPainZones": [
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 60,
    "isTimeBased": false
  },
  {
    "name": "Band Good Morning Band",
    "slug": "bulk-band-gm-band",
    "description": "Widerstandsband: Good Morning Band.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "RESISTANCE_BAND"
    ],
    "primaryMuscles": [
      "HAMSTRINGS"
    ],
    "secondaryMuscles": [
      "BACK"
    ],
    "cautionPainZones": [
      "LOWER_BACK",
      "HIP"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 60,
    "isTimeBased": false
  },
  {
    "name": "Band Dead Bug mit Band",
    "slug": "bulk-band-dead-bug-band",
    "description": "Widerstandsband: Dead Bug mit Band.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "RESISTANCE_BAND"
    ],
    "primaryMuscles": [
      "CORE_ABS"
    ],
    "secondaryMuscles": [],
    "cautionPainZones": [
      "LOWER_BACK",
      "NECK"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 60,
    "isTimeBased": false
  },
  {
    "name": "Band Pallof Band kniend",
    "slug": "bulk-band-pallof-kneel-band",
    "description": "Widerstandsband: Pallof Band kniend.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "RESISTANCE_BAND"
    ],
    "primaryMuscles": [
      "CORE_ABS"
    ],
    "secondaryMuscles": [],
    "cautionPainZones": [
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 60,
    "isTimeBased": false
  },
  {
    "name": "Eigengewicht Liegestütze breit",
    "slug": "bulk-bw-push-up-wide",
    "description": "Ohne Zusatzgewicht: Liegestütze breit.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "NONE"
    ],
    "primaryMuscles": [
      "CHEST"
    ],
    "secondaryMuscles": [
      "SHOULDERS"
    ],
    "cautionPainZones": [
      "WRIST",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 75,
    "isTimeBased": false
  },
  {
    "name": "Eigengewicht Liegestütze Archer (leicht)",
    "slug": "bulk-bw-push-up-archer",
    "description": "Ohne Zusatzgewicht: Liegestütze Archer (leicht).",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "NONE"
    ],
    "primaryMuscles": [
      "CHEST"
    ],
    "secondaryMuscles": [
      "SHOULDERS",
      "TRICEPS"
    ],
    "cautionPainZones": [
      "WRIST",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Eigengewicht Pseudo Planche Lean",
    "slug": "bulk-bw-pseudo-planche-lean",
    "description": "Ohne Zusatzgewicht: Pseudo Planche Lean.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "NONE"
    ],
    "primaryMuscles": [
      "SHOULDERS"
    ],
    "secondaryMuscles": [
      "CHEST",
      "CORE_ABS"
    ],
    "cautionPainZones": [
      "WRIST",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 60,
    "isTimeBased": false
  },
  {
    "name": "Eigengewicht Dips Barren",
    "slug": "bulk-bw-parallel-bar-dip",
    "description": "Ohne Zusatzgewicht: Dips Barren.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "NONE"
    ],
    "primaryMuscles": [
      "CHEST"
    ],
    "secondaryMuscles": [
      "TRICEPS",
      "SHOULDERS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "ELBOW"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Eigengewicht Chin-up eng",
    "slug": "bulk-bw-chin-up-close",
    "description": "Ohne Zusatzgewicht: Chin-up eng.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "PULLUP_BAR"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "BICEPS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "ELBOW"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Eigengewicht Klimmzug breit",
    "slug": "bulk-bw-pull-up-wide",
    "description": "Ohne Zusatzgewicht: Klimmzug breit.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "PULLUP_BAR"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "BICEPS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "ELBOW"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Eigengewicht Klimmzug Hammer",
    "slug": "bulk-bw-pull-up-neutral",
    "description": "Ohne Zusatzgewicht: Klimmzug Hammer.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "PULLUP_BAR"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "BICEPS",
      "FOREARMS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "ELBOW"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Eigengewicht Typewriter Pull-up",
    "slug": "bulk-bw-pull-up-typewriter",
    "description": "Ohne Zusatzgewicht: Typewriter Pull-up.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "PULLUP_BAR"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "BICEPS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "ELBOW"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 105,
    "isTimeBased": false
  },
  {
    "name": "Eigengewicht Australische Klimmzüge tief",
    "slug": "bulk-bw-inverted-row-low",
    "description": "Ohne Zusatzgewicht: Australische Klimmzüge tief.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "NONE"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "BICEPS"
    ],
    "cautionPainZones": [
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 75,
    "isTimeBased": false
  },
  {
    "name": "Eigengewicht Shrimp Squat assistiert",
    "slug": "bulk-bw-shrimp-squat-assisted",
    "description": "Ohne Zusatzgewicht: Shrimp Squat assistiert.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "NONE"
    ],
    "primaryMuscles": [
      "QUADS"
    ],
    "secondaryMuscles": [
      "GLUTES"
    ],
    "cautionPainZones": [
      "KNEE",
      "HIP"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Eigengewicht Dragon Squat (Cossack tief)",
    "slug": "bulk-bw-cossack-deep-bw",
    "description": "Ohne Zusatzgewicht: Dragon Squat (Cossack tief).",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "NONE"
    ],
    "primaryMuscles": [
      "QUADS"
    ],
    "secondaryMuscles": [
      "HAMSTRINGS",
      "GLUTES"
    ],
    "cautionPainZones": [
      "KNEE",
      "HIP"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Eigengewicht Nordic Curl assistiert",
    "slug": "bulk-bw-nordic-assisted-bw",
    "description": "Ohne Zusatzgewicht: Nordic Curl assistiert.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "NONE"
    ],
    "primaryMuscles": [
      "HAMSTRINGS"
    ],
    "secondaryMuscles": [
      "GLUTES"
    ],
    "cautionPainZones": [
      "KNEE",
      "HIP"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Eigengewicht Single Leg Calf Raise",
    "slug": "bulk-bw-single-calf-bw",
    "description": "Ohne Zusatzgewicht: Single Leg Calf Raise.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "NONE"
    ],
    "primaryMuscles": [
      "CALVES"
    ],
    "secondaryMuscles": [],
    "cautionPainZones": [
      "ANKLE",
      "KNEE"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 60,
    "isTimeBased": false
  },
  {
    "name": "Eigengewicht Handstand Hold Wand",
    "slug": "bulk-bw-handstand-wall-hold",
    "description": "Ohne Zusatzgewicht: Handstand Hold Wand.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "NONE"
    ],
    "primaryMuscles": [
      "SHOULDERS"
    ],
    "secondaryMuscles": [
      "CORE_ABS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "WRIST",
      "NECK"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 60,
    "isTimeBased": false
  },
  {
    "name": "Eigengewicht Crow Pose Prep",
    "slug": "bulk-bw-crow-prep-bw",
    "description": "Ohne Zusatzgewicht: Crow Pose Prep.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "NONE"
    ],
    "primaryMuscles": [
      "CORE_ABS"
    ],
    "secondaryMuscles": [
      "SHOULDERS",
      "FOREARMS"
    ],
    "cautionPainZones": [
      "WRIST",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 60,
    "isTimeBased": false
  },
  {
    "name": "Eigengewicht Hängende Beinheben",
    "slug": "bulk-bw-hanging-leg-raise",
    "description": "Ohne Zusatzgewicht: Hängende Beinheben.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "PULLUP_BAR"
    ],
    "primaryMuscles": [
      "CORE_ABS"
    ],
    "secondaryMuscles": [
      "FOREARMS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "WRIST"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 75,
    "isTimeBased": false
  },
  {
    "name": "Gerät Beinpresse",
    "slug": "bulk-mach-leg-press",
    "description": "Maschine: Beinpresse, Sitzhöhe und Range einstellen.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "MACHINES"
    ],
    "primaryMuscles": [
      "QUADS"
    ],
    "secondaryMuscles": [
      "GLUTES"
    ],
    "cautionPainZones": [
      "KNEE",
      "LOWER_BACK"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 75,
    "isTimeBased": false
  },
  {
    "name": "Gerät Beinstrecker",
    "slug": "bulk-mach-leg-extension",
    "description": "Maschine: Beinstrecker, Sitzhöhe und Range einstellen.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "MACHINES"
    ],
    "primaryMuscles": [
      "QUADS"
    ],
    "secondaryMuscles": [],
    "cautionPainZones": [
      "KNEE"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 75,
    "isTimeBased": false
  },
  {
    "name": "Gerät Beinbeuger liegend",
    "slug": "bulk-mach-lying-leg-curl",
    "description": "Maschine: Beinbeuger liegend, Sitzhöhe und Range einstellen.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "MACHINES"
    ],
    "primaryMuscles": [
      "HAMSTRINGS"
    ],
    "secondaryMuscles": [],
    "cautionPainZones": [
      "KNEE"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 75,
    "isTimeBased": false
  },
  {
    "name": "Gerät Latzug Maschine",
    "slug": "bulk-mach-lat-machine",
    "description": "Maschine: Latzug Maschine, Sitzhöhe und Range einstellen.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "MACHINES"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "BICEPS"
    ],
    "cautionPainZones": [
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 75,
    "isTimeBased": false
  },
  {
    "name": "Gerät Brustpresse sitzend",
    "slug": "bulk-mach-chest-press-machine",
    "description": "Maschine: Brustpresse sitzend, Sitzhöhe und Range einstellen.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "MACHINES"
    ],
    "primaryMuscles": [
      "CHEST"
    ],
    "secondaryMuscles": [
      "TRICEPS"
    ],
    "cautionPainZones": [
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 75,
    "isTimeBased": false
  },
  {
    "name": "Gerät Schulterpresse Maschine",
    "slug": "bulk-mach-shoulder-press-machine",
    "description": "Maschine: Schulterpresse Maschine, Sitzhöhe und Range einstellen.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "MACHINES"
    ],
    "primaryMuscles": [
      "SHOULDERS"
    ],
    "secondaryMuscles": [
      "TRICEPS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "NECK"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 75,
    "isTimeBased": false
  },
  {
    "name": "Gerät Rudern Maschine",
    "slug": "bulk-mach-row-machine",
    "description": "Maschine: Rudern Maschine, Sitzhöhe und Range einstellen.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "MACHINES"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "BICEPS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "LOWER_BACK"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 75,
    "isTimeBased": false
  },
  {
    "name": "Gerät Hackenschmidt Kniebeuge",
    "slug": "bulk-mach-hack-squat",
    "description": "Maschine: Hackenschmidt Kniebeuge, Sitzhöhe und Range einstellen.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "MACHINES"
    ],
    "primaryMuscles": [
      "QUADS"
    ],
    "secondaryMuscles": [
      "GLUTES"
    ],
    "cautionPainZones": [
      "KNEE",
      "LOWER_BACK"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 75,
    "isTimeBased": false
  },
  {
    "name": "Gerät Wadenmaschine stehend",
    "slug": "bulk-mach-calf-machine-stand",
    "description": "Maschine: Wadenmaschine stehend, Sitzhöhe und Range einstellen.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "MACHINES"
    ],
    "primaryMuscles": [
      "CALVES"
    ],
    "secondaryMuscles": [],
    "cautionPainZones": [
      "ANKLE",
      "KNEE"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 75,
    "isTimeBased": false
  },
  {
    "name": "Gerät Adduktoren Maschine",
    "slug": "bulk-mach-adductor-machine",
    "description": "Maschine: Adduktoren Maschine, Sitzhöhe und Range einstellen.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "MACHINES"
    ],
    "primaryMuscles": [
      "QUADS"
    ],
    "secondaryMuscles": [
      "GLUTES"
    ],
    "cautionPainZones": [
      "HIP",
      "KNEE"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 75,
    "isTimeBased": false
  },
  {
    "name": "Gerät Abduktoren Maschine",
    "slug": "bulk-mach-abductor-machine",
    "description": "Maschine: Abduktoren Maschine, Sitzhöhe und Range einstellen.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "MACHINES"
    ],
    "primaryMuscles": [
      "GLUTES"
    ],
    "secondaryMuscles": [],
    "cautionPainZones": [
      "HIP",
      "KNEE"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 75,
    "isTimeBased": false
  },
  {
    "name": "Gerät Butterfly (Pec Deck)",
    "slug": "bulk-mach-pec-deck",
    "description": "Maschine: Butterfly (Pec Deck), Sitzhöhe und Range einstellen.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "MACHINES"
    ],
    "primaryMuscles": [
      "CHEST"
    ],
    "secondaryMuscles": [
      "SHOULDERS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "CHEST"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 75,
    "isTimeBased": false
  },
  {
    "name": "Gerät Hyperextension Rücken",
    "slug": "bulk-mach-back-extension-bench",
    "description": "Maschine: Hyperextension Rücken, Sitzhöhe und Range einstellen.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "MACHINES"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "GLUTES",
      "HAMSTRINGS"
    ],
    "cautionPainZones": [
      "LOWER_BACK",
      "HIP"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 75,
    "isTimeBased": false
  },
  {
    "name": "Gerät Bauchmaschine Crunch",
    "slug": "bulk-mach-ab-crunch-machine",
    "description": "Maschine: Bauchmaschine Crunch, Sitzhöhe und Range einstellen.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "MACHINES"
    ],
    "primaryMuscles": [
      "CORE_ABS"
    ],
    "secondaryMuscles": [],
    "cautionPainZones": [
      "NECK",
      "LOWER_BACK"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 75,
    "isTimeBased": false
  },
  {
    "name": "Dead Bug langsam",
    "slug": "bulk-core-dead-bug-slow",
    "description": "Gegenseitig Arm/Bein, Rücken flach.",
    "difficulty": "BEGINNER",
    "exerciseType": "CORE",
    "equipment": [
      "NONE"
    ],
    "primaryMuscles": [
      "CORE_ABS"
    ],
    "secondaryMuscles": [],
    "cautionPainZones": [
      "LOWER_BACK",
      "NECK"
    ],
    "repMin": 8,
    "repMax": 12,
    "defaultSets": 3,
    "defaultRestSec": 45,
    "isTimeBased": true,
    "defaultDurationSec": 40
  },
  {
    "name": "Bird Dog Pause",
    "slug": "bulk-core-bird-dog-pause",
    "description": "Ausgestreckt halten 2–3 s.",
    "difficulty": "BEGINNER",
    "exerciseType": "CORE",
    "equipment": [
      "NONE"
    ],
    "primaryMuscles": [
      "CORE_ABS"
    ],
    "secondaryMuscles": [],
    "cautionPainZones": [
      "LOWER_BACK",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 12,
    "defaultSets": 3,
    "defaultRestSec": 45,
    "isTimeBased": true,
    "defaultDurationSec": 30
  },
  {
    "name": "Side Plank Clamshell Combo",
    "slug": "bulk-core-side-plank-clam",
    "description": "Seitstütz mit Knie öffnen.",
    "difficulty": "BEGINNER",
    "exerciseType": "CORE",
    "equipment": [
      "NONE"
    ],
    "primaryMuscles": [
      "CORE_ABS"
    ],
    "secondaryMuscles": [],
    "cautionPainZones": [
      "SHOULDER",
      "WRIST",
      "HIP"
    ],
    "repMin": 6,
    "repMax": 10,
    "defaultSets": 3,
    "defaultRestSec": 45,
    "isTimeBased": true,
    "defaultDurationSec": 25
  },
  {
    "name": "Bear Plank Shoulder Tap",
    "slug": "bulk-core-bear-tap",
    "description": "Knie leicht, Schulter antippen.",
    "difficulty": "BEGINNER",
    "exerciseType": "CORE",
    "equipment": [
      "MAT"
    ],
    "primaryMuscles": [
      "CORE_ABS"
    ],
    "secondaryMuscles": [],
    "cautionPainZones": [
      "WRIST",
      "SHOULDER"
    ],
    "repMin": 10,
    "repMax": 16,
    "defaultSets": 3,
    "defaultRestSec": 45,
    "isTimeBased": true,
    "defaultDurationSec": 30
  },
  {
    "name": "Hollow Rock",
    "slug": "bulk-core-hollow-rock",
    "description": "Hollow Body, sanft schaukeln.",
    "difficulty": "BEGINNER",
    "exerciseType": "CORE",
    "equipment": [
      "NONE"
    ],
    "primaryMuscles": [
      "CORE_ABS"
    ],
    "secondaryMuscles": [],
    "cautionPainZones": [
      "LOWER_BACK",
      "NECK"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 45,
    "isTimeBased": true,
    "defaultDurationSec": 25
  },
  {
    "name": "V-Ups",
    "slug": "bulk-core-v-ups",
    "description": "Ober- und Unterkörper heben.",
    "difficulty": "BEGINNER",
    "exerciseType": "CORE",
    "equipment": [
      "NONE"
    ],
    "primaryMuscles": [
      "CORE_ABS"
    ],
    "secondaryMuscles": [],
    "cautionPainZones": [
      "LOWER_BACK",
      "NECK"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 45,
    "isTimeBased": false,
    "defaultDurationSec": null
  },
  {
    "name": "Russian Twist ohne Gewicht",
    "slug": "bulk-core-russian-twist-bw",
    "description": "Füße bodennah, Rotation.",
    "difficulty": "BEGINNER",
    "exerciseType": "CORE",
    "equipment": [
      "NONE"
    ],
    "primaryMuscles": [
      "CORE_ABS"
    ],
    "secondaryMuscles": [],
    "cautionPainZones": [
      "LOWER_BACK"
    ],
    "repMin": 12,
    "repMax": 24,
    "defaultSets": 3,
    "defaultRestSec": 45,
    "isTimeBased": false,
    "defaultDurationSec": null
  },
  {
    "name": "Pallof-Iso stehend (Körpergewicht)",
    "slug": "bulk-core-pallof-iso-bw",
    "description": "Arme ausgestreckt, Rumpf gegen Rotation stabil.",
    "difficulty": "BEGINNER",
    "exerciseType": "CORE",
    "equipment": [
      "NONE"
    ],
    "primaryMuscles": [
      "CORE_ABS"
    ],
    "secondaryMuscles": [],
    "cautionPainZones": [
      "SHOULDER",
      "HIP"
    ],
    "repMin": 6,
    "repMax": 10,
    "defaultSets": 3,
    "defaultRestSec": 45,
    "isTimeBased": true,
    "defaultDurationSec": 30
  },
  {
    "name": "Plank Reach",
    "slug": "bulk-core-plank-reach",
    "description": "Unterarmstütz, Arm nach vorne strecken.",
    "difficulty": "BEGINNER",
    "exerciseType": "CORE",
    "equipment": [
      "MAT"
    ],
    "primaryMuscles": [
      "CORE_ABS"
    ],
    "secondaryMuscles": [],
    "cautionPainZones": [
      "SHOULDER",
      "WRIST"
    ],
    "repMin": 8,
    "repMax": 14,
    "defaultSets": 3,
    "defaultRestSec": 45,
    "isTimeBased": true,
    "defaultDurationSec": 35
  },
  {
    "name": "Superman W",
    "slug": "bulk-core-superman-w",
    "description": "Bauch liegend, Arme in W anheben.",
    "difficulty": "BEGINNER",
    "exerciseType": "CORE",
    "equipment": [
      "NONE"
    ],
    "primaryMuscles": [
      "CORE_ABS"
    ],
    "secondaryMuscles": [],
    "cautionPainZones": [
      "LOWER_BACK",
      "NECK"
    ],
    "repMin": 10,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 45,
    "isTimeBased": false,
    "defaultDurationSec": null
  },
  {
    "name": "Kurzhantel Kombiübung Serie 1",
    "slug": "bulk-db-combo-series-1",
    "description": "Vielseitige Kurzhantel-Kombination 1: Technik vor Gewicht, kontrollierte Wiederholungen.",
    "difficulty": "LIGHT_INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "FULL_BODY"
    ],
    "secondaryMuscles": [
      "SHOULDERS",
      "QUADS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "KNEE",
      "LOWER_BACK"
    ],
    "repMin": 10,
    "repMax": 14,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Kombiübung Serie 2",
    "slug": "bulk-db-combo-series-2",
    "description": "Vielseitige Kurzhantel-Kombination 2: Technik vor Gewicht, kontrollierte Wiederholungen.",
    "difficulty": "LIGHT_INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "FULL_BODY"
    ],
    "secondaryMuscles": [
      "SHOULDERS",
      "QUADS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "KNEE",
      "LOWER_BACK"
    ],
    "repMin": 10,
    "repMax": 14,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Kombiübung Serie 3",
    "slug": "bulk-db-combo-series-3",
    "description": "Vielseitige Kurzhantel-Kombination 3: Technik vor Gewicht, kontrollierte Wiederholungen.",
    "difficulty": "LIGHT_INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "FULL_BODY"
    ],
    "secondaryMuscles": [
      "SHOULDERS",
      "QUADS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "KNEE",
      "LOWER_BACK"
    ],
    "repMin": 10,
    "repMax": 14,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Kombiübung Serie 4",
    "slug": "bulk-db-combo-series-4",
    "description": "Vielseitige Kurzhantel-Kombination 4: Technik vor Gewicht, kontrollierte Wiederholungen.",
    "difficulty": "LIGHT_INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "FULL_BODY"
    ],
    "secondaryMuscles": [
      "SHOULDERS",
      "QUADS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "KNEE",
      "LOWER_BACK"
    ],
    "repMin": 10,
    "repMax": 14,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Kombiübung Serie 5",
    "slug": "bulk-db-combo-series-5",
    "description": "Vielseitige Kurzhantel-Kombination 5: Technik vor Gewicht, kontrollierte Wiederholungen.",
    "difficulty": "LIGHT_INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "FULL_BODY"
    ],
    "secondaryMuscles": [
      "SHOULDERS",
      "QUADS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "KNEE",
      "LOWER_BACK"
    ],
    "repMin": 10,
    "repMax": 14,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Kombiübung Serie 6",
    "slug": "bulk-db-combo-series-6",
    "description": "Vielseitige Kurzhantel-Kombination 6: Technik vor Gewicht, kontrollierte Wiederholungen.",
    "difficulty": "LIGHT_INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "FULL_BODY"
    ],
    "secondaryMuscles": [
      "SHOULDERS",
      "QUADS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "KNEE",
      "LOWER_BACK"
    ],
    "repMin": 10,
    "repMax": 14,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Kombiübung Serie 7",
    "slug": "bulk-db-combo-series-7",
    "description": "Vielseitige Kurzhantel-Kombination 7: Technik vor Gewicht, kontrollierte Wiederholungen.",
    "difficulty": "LIGHT_INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "FULL_BODY"
    ],
    "secondaryMuscles": [
      "SHOULDERS",
      "QUADS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "KNEE",
      "LOWER_BACK"
    ],
    "repMin": 10,
    "repMax": 14,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Kombiübung Serie 8",
    "slug": "bulk-db-combo-series-8",
    "description": "Vielseitige Kurzhantel-Kombination 8: Technik vor Gewicht, kontrollierte Wiederholungen.",
    "difficulty": "LIGHT_INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "FULL_BODY"
    ],
    "secondaryMuscles": [
      "SHOULDERS",
      "QUADS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "KNEE",
      "LOWER_BACK"
    ],
    "repMin": 10,
    "repMax": 14,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Kombiübung Serie 9",
    "slug": "bulk-db-combo-series-9",
    "description": "Vielseitige Kurzhantel-Kombination 9: Technik vor Gewicht, kontrollierte Wiederholungen.",
    "difficulty": "LIGHT_INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "FULL_BODY"
    ],
    "secondaryMuscles": [
      "SHOULDERS",
      "QUADS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "KNEE",
      "LOWER_BACK"
    ],
    "repMin": 10,
    "repMax": 14,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Kombiübung Serie 10",
    "slug": "bulk-db-combo-series-10",
    "description": "Vielseitige Kurzhantel-Kombination 10: Technik vor Gewicht, kontrollierte Wiederholungen.",
    "difficulty": "LIGHT_INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "FULL_BODY"
    ],
    "secondaryMuscles": [
      "SHOULDERS",
      "QUADS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "KNEE",
      "LOWER_BACK"
    ],
    "repMin": 10,
    "repMax": 14,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Kombiübung Serie 11",
    "slug": "bulk-db-combo-series-11",
    "description": "Vielseitige Kurzhantel-Kombination 11: Technik vor Gewicht, kontrollierte Wiederholungen.",
    "difficulty": "LIGHT_INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "FULL_BODY"
    ],
    "secondaryMuscles": [
      "SHOULDERS",
      "QUADS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "KNEE",
      "LOWER_BACK"
    ],
    "repMin": 10,
    "repMax": 14,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Kombiübung Serie 12",
    "slug": "bulk-db-combo-series-12",
    "description": "Vielseitige Kurzhantel-Kombination 12: Technik vor Gewicht, kontrollierte Wiederholungen.",
    "difficulty": "LIGHT_INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "FULL_BODY"
    ],
    "secondaryMuscles": [
      "SHOULDERS",
      "QUADS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "KNEE",
      "LOWER_BACK"
    ],
    "repMin": 10,
    "repMax": 14,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Kombiübung Serie 13",
    "slug": "bulk-db-combo-series-13",
    "description": "Vielseitige Kurzhantel-Kombination 13: Technik vor Gewicht, kontrollierte Wiederholungen.",
    "difficulty": "LIGHT_INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "FULL_BODY"
    ],
    "secondaryMuscles": [
      "SHOULDERS",
      "QUADS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "KNEE",
      "LOWER_BACK"
    ],
    "repMin": 10,
    "repMax": 14,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Kombiübung Serie 14",
    "slug": "bulk-db-combo-series-14",
    "description": "Vielseitige Kurzhantel-Kombination 14: Technik vor Gewicht, kontrollierte Wiederholungen.",
    "difficulty": "LIGHT_INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "FULL_BODY"
    ],
    "secondaryMuscles": [
      "SHOULDERS",
      "QUADS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "KNEE",
      "LOWER_BACK"
    ],
    "repMin": 10,
    "repMax": 14,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Kombiübung Serie 15",
    "slug": "bulk-db-combo-series-15",
    "description": "Vielseitige Kurzhantel-Kombination 15: Technik vor Gewicht, kontrollierte Wiederholungen.",
    "difficulty": "LIGHT_INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "FULL_BODY"
    ],
    "secondaryMuscles": [
      "SHOULDERS",
      "QUADS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "KNEE",
      "LOWER_BACK"
    ],
    "repMin": 10,
    "repMax": 14,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Kombiübung Serie 16",
    "slug": "bulk-db-combo-series-16",
    "description": "Vielseitige Kurzhantel-Kombination 16: Technik vor Gewicht, kontrollierte Wiederholungen.",
    "difficulty": "LIGHT_INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "FULL_BODY"
    ],
    "secondaryMuscles": [
      "SHOULDERS",
      "QUADS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "KNEE",
      "LOWER_BACK"
    ],
    "repMin": 10,
    "repMax": 14,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Kombiübung Serie 17",
    "slug": "bulk-db-combo-series-17",
    "description": "Vielseitige Kurzhantel-Kombination 17: Technik vor Gewicht, kontrollierte Wiederholungen.",
    "difficulty": "LIGHT_INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "FULL_BODY"
    ],
    "secondaryMuscles": [
      "SHOULDERS",
      "QUADS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "KNEE",
      "LOWER_BACK"
    ],
    "repMin": 10,
    "repMax": 14,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Kombiübung Serie 18",
    "slug": "bulk-db-combo-series-18",
    "description": "Vielseitige Kurzhantel-Kombination 18: Technik vor Gewicht, kontrollierte Wiederholungen.",
    "difficulty": "LIGHT_INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "FULL_BODY"
    ],
    "secondaryMuscles": [
      "SHOULDERS",
      "QUADS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "KNEE",
      "LOWER_BACK"
    ],
    "repMin": 10,
    "repMax": 14,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Kombiübung Serie 19",
    "slug": "bulk-db-combo-series-19",
    "description": "Vielseitige Kurzhantel-Kombination 19: Technik vor Gewicht, kontrollierte Wiederholungen.",
    "difficulty": "LIGHT_INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "FULL_BODY"
    ],
    "secondaryMuscles": [
      "SHOULDERS",
      "QUADS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "KNEE",
      "LOWER_BACK"
    ],
    "repMin": 10,
    "repMax": 14,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Kombiübung Serie 20",
    "slug": "bulk-db-combo-series-20",
    "description": "Vielseitige Kurzhantel-Kombination 20: Technik vor Gewicht, kontrollierte Wiederholungen.",
    "difficulty": "LIGHT_INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "FULL_BODY"
    ],
    "secondaryMuscles": [
      "SHOULDERS",
      "QUADS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "KNEE",
      "LOWER_BACK"
    ],
    "repMin": 10,
    "repMax": 14,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Kombiübung Serie 21",
    "slug": "bulk-db-combo-series-21",
    "description": "Vielseitige Kurzhantel-Kombination 21: Technik vor Gewicht, kontrollierte Wiederholungen.",
    "difficulty": "LIGHT_INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "FULL_BODY"
    ],
    "secondaryMuscles": [
      "SHOULDERS",
      "QUADS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "KNEE",
      "LOWER_BACK"
    ],
    "repMin": 10,
    "repMax": 14,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Kombiübung Serie 22",
    "slug": "bulk-db-combo-series-22",
    "description": "Vielseitige Kurzhantel-Kombination 22: Technik vor Gewicht, kontrollierte Wiederholungen.",
    "difficulty": "LIGHT_INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "FULL_BODY"
    ],
    "secondaryMuscles": [
      "SHOULDERS",
      "QUADS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "KNEE",
      "LOWER_BACK"
    ],
    "repMin": 10,
    "repMax": 14,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Kombiübung Serie 23",
    "slug": "bulk-db-combo-series-23",
    "description": "Vielseitige Kurzhantel-Kombination 23: Technik vor Gewicht, kontrollierte Wiederholungen.",
    "difficulty": "LIGHT_INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "FULL_BODY"
    ],
    "secondaryMuscles": [
      "SHOULDERS",
      "QUADS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "KNEE",
      "LOWER_BACK"
    ],
    "repMin": 10,
    "repMax": 14,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Kombiübung Serie 24",
    "slug": "bulk-db-combo-series-24",
    "description": "Vielseitige Kurzhantel-Kombination 24: Technik vor Gewicht, kontrollierte Wiederholungen.",
    "difficulty": "LIGHT_INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "FULL_BODY"
    ],
    "secondaryMuscles": [
      "SHOULDERS",
      "QUADS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "KNEE",
      "LOWER_BACK"
    ],
    "repMin": 10,
    "repMax": 14,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Kombiübung Serie 25",
    "slug": "bulk-db-combo-series-25",
    "description": "Vielseitige Kurzhantel-Kombination 25: Technik vor Gewicht, kontrollierte Wiederholungen.",
    "difficulty": "LIGHT_INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "FULL_BODY"
    ],
    "secondaryMuscles": [
      "SHOULDERS",
      "QUADS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "KNEE",
      "LOWER_BACK"
    ],
    "repMin": 10,
    "repMax": 14,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Kombiübung Serie 26",
    "slug": "bulk-db-combo-series-26",
    "description": "Vielseitige Kurzhantel-Kombination 26: Technik vor Gewicht, kontrollierte Wiederholungen.",
    "difficulty": "LIGHT_INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "FULL_BODY"
    ],
    "secondaryMuscles": [
      "SHOULDERS",
      "QUADS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "KNEE",
      "LOWER_BACK"
    ],
    "repMin": 10,
    "repMax": 14,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Kombiübung Serie 27",
    "slug": "bulk-db-combo-series-27",
    "description": "Vielseitige Kurzhantel-Kombination 27: Technik vor Gewicht, kontrollierte Wiederholungen.",
    "difficulty": "LIGHT_INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "FULL_BODY"
    ],
    "secondaryMuscles": [
      "SHOULDERS",
      "QUADS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "KNEE",
      "LOWER_BACK"
    ],
    "repMin": 10,
    "repMax": 14,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Kombiübung Serie 28",
    "slug": "bulk-db-combo-series-28",
    "description": "Vielseitige Kurzhantel-Kombination 28: Technik vor Gewicht, kontrollierte Wiederholungen.",
    "difficulty": "LIGHT_INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "FULL_BODY"
    ],
    "secondaryMuscles": [
      "SHOULDERS",
      "QUADS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "KNEE",
      "LOWER_BACK"
    ],
    "repMin": 10,
    "repMax": 14,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Kombiübung Serie 29",
    "slug": "bulk-db-combo-series-29",
    "description": "Vielseitige Kurzhantel-Kombination 29: Technik vor Gewicht, kontrollierte Wiederholungen.",
    "difficulty": "LIGHT_INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "FULL_BODY"
    ],
    "secondaryMuscles": [
      "SHOULDERS",
      "QUADS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "KNEE",
      "LOWER_BACK"
    ],
    "repMin": 10,
    "repMax": 14,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Kombiübung Serie 30",
    "slug": "bulk-db-combo-series-30",
    "description": "Vielseitige Kurzhantel-Kombination 30: Technik vor Gewicht, kontrollierte Wiederholungen.",
    "difficulty": "LIGHT_INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "FULL_BODY"
    ],
    "secondaryMuscles": [
      "SHOULDERS",
      "QUADS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "KNEE",
      "LOWER_BACK"
    ],
    "repMin": 10,
    "repMax": 14,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Kombiübung Serie 31",
    "slug": "bulk-db-combo-series-31",
    "description": "Vielseitige Kurzhantel-Kombination 31: Technik vor Gewicht, kontrollierte Wiederholungen.",
    "difficulty": "LIGHT_INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "FULL_BODY"
    ],
    "secondaryMuscles": [
      "SHOULDERS",
      "QUADS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "KNEE",
      "LOWER_BACK"
    ],
    "repMin": 10,
    "repMax": 14,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Kombiübung Serie 32",
    "slug": "bulk-db-combo-series-32",
    "description": "Vielseitige Kurzhantel-Kombination 32: Technik vor Gewicht, kontrollierte Wiederholungen.",
    "difficulty": "LIGHT_INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "FULL_BODY"
    ],
    "secondaryMuscles": [
      "SHOULDERS",
      "QUADS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "KNEE",
      "LOWER_BACK"
    ],
    "repMin": 10,
    "repMax": 14,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Kombiübung Serie 33",
    "slug": "bulk-db-combo-series-33",
    "description": "Vielseitige Kurzhantel-Kombination 33: Technik vor Gewicht, kontrollierte Wiederholungen.",
    "difficulty": "LIGHT_INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "FULL_BODY"
    ],
    "secondaryMuscles": [
      "SHOULDERS",
      "QUADS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "KNEE",
      "LOWER_BACK"
    ],
    "repMin": 10,
    "repMax": 14,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Kombiübung Serie 34",
    "slug": "bulk-db-combo-series-34",
    "description": "Vielseitige Kurzhantel-Kombination 34: Technik vor Gewicht, kontrollierte Wiederholungen.",
    "difficulty": "LIGHT_INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "FULL_BODY"
    ],
    "secondaryMuscles": [
      "SHOULDERS",
      "QUADS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "KNEE",
      "LOWER_BACK"
    ],
    "repMin": 10,
    "repMax": 14,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Kombiübung Serie 35",
    "slug": "bulk-db-combo-series-35",
    "description": "Vielseitige Kurzhantel-Kombination 35: Technik vor Gewicht, kontrollierte Wiederholungen.",
    "difficulty": "LIGHT_INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "FULL_BODY"
    ],
    "secondaryMuscles": [
      "SHOULDERS",
      "QUADS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "KNEE",
      "LOWER_BACK"
    ],
    "repMin": 10,
    "repMax": 14,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Kombiübung Serie 36",
    "slug": "bulk-db-combo-series-36",
    "description": "Vielseitige Kurzhantel-Kombination 36: Technik vor Gewicht, kontrollierte Wiederholungen.",
    "difficulty": "LIGHT_INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "FULL_BODY"
    ],
    "secondaryMuscles": [
      "SHOULDERS",
      "QUADS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "KNEE",
      "LOWER_BACK"
    ],
    "repMin": 10,
    "repMax": 14,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Kombiübung Serie 37",
    "slug": "bulk-db-combo-series-37",
    "description": "Vielseitige Kurzhantel-Kombination 37: Technik vor Gewicht, kontrollierte Wiederholungen.",
    "difficulty": "LIGHT_INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "FULL_BODY"
    ],
    "secondaryMuscles": [
      "SHOULDERS",
      "QUADS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "KNEE",
      "LOWER_BACK"
    ],
    "repMin": 10,
    "repMax": 14,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Kombiübung Serie 38",
    "slug": "bulk-db-combo-series-38",
    "description": "Vielseitige Kurzhantel-Kombination 38: Technik vor Gewicht, kontrollierte Wiederholungen.",
    "difficulty": "LIGHT_INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "FULL_BODY"
    ],
    "secondaryMuscles": [
      "SHOULDERS",
      "QUADS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "KNEE",
      "LOWER_BACK"
    ],
    "repMin": 10,
    "repMax": 14,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Kombiübung Serie 39",
    "slug": "bulk-db-combo-series-39",
    "description": "Vielseitige Kurzhantel-Kombination 39: Technik vor Gewicht, kontrollierte Wiederholungen.",
    "difficulty": "LIGHT_INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "FULL_BODY"
    ],
    "secondaryMuscles": [
      "SHOULDERS",
      "QUADS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "KNEE",
      "LOWER_BACK"
    ],
    "repMin": 10,
    "repMax": 14,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Kombiübung Serie 40",
    "slug": "bulk-db-combo-series-40",
    "description": "Vielseitige Kurzhantel-Kombination 40: Technik vor Gewicht, kontrollierte Wiederholungen.",
    "difficulty": "LIGHT_INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "FULL_BODY"
    ],
    "secondaryMuscles": [
      "SHOULDERS",
      "QUADS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "KNEE",
      "LOWER_BACK"
    ],
    "repMin": 10,
    "repMax": 14,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Kombiübung Serie 41",
    "slug": "bulk-db-combo-series-41",
    "description": "Vielseitige Kurzhantel-Kombination 41: Technik vor Gewicht, kontrollierte Wiederholungen.",
    "difficulty": "LIGHT_INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "FULL_BODY"
    ],
    "secondaryMuscles": [
      "SHOULDERS",
      "QUADS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "KNEE",
      "LOWER_BACK"
    ],
    "repMin": 10,
    "repMax": 14,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Kurzhantel Kombiübung Serie 42",
    "slug": "bulk-db-combo-series-42",
    "description": "Vielseitige Kurzhantel-Kombination 42: Technik vor Gewicht, kontrollierte Wiederholungen.",
    "difficulty": "LIGHT_INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "DUMBBELL"
    ],
    "primaryMuscles": [
      "FULL_BODY"
    ],
    "secondaryMuscles": [
      "SHOULDERS",
      "QUADS"
    ],
    "cautionPainZones": [
      "SHOULDER",
      "KNEE",
      "LOWER_BACK"
    ],
    "repMin": 10,
    "repMax": 14,
    "defaultSets": 3,
    "defaultRestSec": 90,
    "isTimeBased": false
  },
  {
    "name": "Langhantel Zusatzmuster 1",
    "slug": "bulk-bb-pattern-extra-1",
    "description": "Langhantel-Grundlagenmuster 1: stabiler Rumpf, volle Kontrolle der Bewegung.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "GLUTES",
      "HAMSTRINGS"
    ],
    "cautionPainZones": [
      "LOWER_BACK",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 120,
    "isTimeBased": false
  },
  {
    "name": "Langhantel Zusatzmuster 2",
    "slug": "bulk-bb-pattern-extra-2",
    "description": "Langhantel-Grundlagenmuster 2: stabiler Rumpf, volle Kontrolle der Bewegung.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "GLUTES",
      "HAMSTRINGS"
    ],
    "cautionPainZones": [
      "LOWER_BACK",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 120,
    "isTimeBased": false
  },
  {
    "name": "Langhantel Zusatzmuster 3",
    "slug": "bulk-bb-pattern-extra-3",
    "description": "Langhantel-Grundlagenmuster 3: stabiler Rumpf, volle Kontrolle der Bewegung.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "GLUTES",
      "HAMSTRINGS"
    ],
    "cautionPainZones": [
      "LOWER_BACK",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 120,
    "isTimeBased": false
  },
  {
    "name": "Langhantel Zusatzmuster 4",
    "slug": "bulk-bb-pattern-extra-4",
    "description": "Langhantel-Grundlagenmuster 4: stabiler Rumpf, volle Kontrolle der Bewegung.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "GLUTES",
      "HAMSTRINGS"
    ],
    "cautionPainZones": [
      "LOWER_BACK",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 120,
    "isTimeBased": false
  },
  {
    "name": "Langhantel Zusatzmuster 5",
    "slug": "bulk-bb-pattern-extra-5",
    "description": "Langhantel-Grundlagenmuster 5: stabiler Rumpf, volle Kontrolle der Bewegung.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "GLUTES",
      "HAMSTRINGS"
    ],
    "cautionPainZones": [
      "LOWER_BACK",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 120,
    "isTimeBased": false
  },
  {
    "name": "Langhantel Zusatzmuster 6",
    "slug": "bulk-bb-pattern-extra-6",
    "description": "Langhantel-Grundlagenmuster 6: stabiler Rumpf, volle Kontrolle der Bewegung.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "GLUTES",
      "HAMSTRINGS"
    ],
    "cautionPainZones": [
      "LOWER_BACK",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 120,
    "isTimeBased": false
  },
  {
    "name": "Langhantel Zusatzmuster 7",
    "slug": "bulk-bb-pattern-extra-7",
    "description": "Langhantel-Grundlagenmuster 7: stabiler Rumpf, volle Kontrolle der Bewegung.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "GLUTES",
      "HAMSTRINGS"
    ],
    "cautionPainZones": [
      "LOWER_BACK",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 120,
    "isTimeBased": false
  },
  {
    "name": "Langhantel Zusatzmuster 8",
    "slug": "bulk-bb-pattern-extra-8",
    "description": "Langhantel-Grundlagenmuster 8: stabiler Rumpf, volle Kontrolle der Bewegung.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "GLUTES",
      "HAMSTRINGS"
    ],
    "cautionPainZones": [
      "LOWER_BACK",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 120,
    "isTimeBased": false
  },
  {
    "name": "Langhantel Zusatzmuster 9",
    "slug": "bulk-bb-pattern-extra-9",
    "description": "Langhantel-Grundlagenmuster 9: stabiler Rumpf, volle Kontrolle der Bewegung.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "GLUTES",
      "HAMSTRINGS"
    ],
    "cautionPainZones": [
      "LOWER_BACK",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 120,
    "isTimeBased": false
  },
  {
    "name": "Langhantel Zusatzmuster 10",
    "slug": "bulk-bb-pattern-extra-10",
    "description": "Langhantel-Grundlagenmuster 10: stabiler Rumpf, volle Kontrolle der Bewegung.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "GLUTES",
      "HAMSTRINGS"
    ],
    "cautionPainZones": [
      "LOWER_BACK",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 120,
    "isTimeBased": false
  },
  {
    "name": "Langhantel Zusatzmuster 11",
    "slug": "bulk-bb-pattern-extra-11",
    "description": "Langhantel-Grundlagenmuster 11: stabiler Rumpf, volle Kontrolle der Bewegung.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "GLUTES",
      "HAMSTRINGS"
    ],
    "cautionPainZones": [
      "LOWER_BACK",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 120,
    "isTimeBased": false
  },
  {
    "name": "Langhantel Zusatzmuster 12",
    "slug": "bulk-bb-pattern-extra-12",
    "description": "Langhantel-Grundlagenmuster 12: stabiler Rumpf, volle Kontrolle der Bewegung.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "GLUTES",
      "HAMSTRINGS"
    ],
    "cautionPainZones": [
      "LOWER_BACK",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 120,
    "isTimeBased": false
  },
  {
    "name": "Langhantel Zusatzmuster 13",
    "slug": "bulk-bb-pattern-extra-13",
    "description": "Langhantel-Grundlagenmuster 13: stabiler Rumpf, volle Kontrolle der Bewegung.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "GLUTES",
      "HAMSTRINGS"
    ],
    "cautionPainZones": [
      "LOWER_BACK",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 120,
    "isTimeBased": false
  },
  {
    "name": "Langhantel Zusatzmuster 14",
    "slug": "bulk-bb-pattern-extra-14",
    "description": "Langhantel-Grundlagenmuster 14: stabiler Rumpf, volle Kontrolle der Bewegung.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "GLUTES",
      "HAMSTRINGS"
    ],
    "cautionPainZones": [
      "LOWER_BACK",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 120,
    "isTimeBased": false
  },
  {
    "name": "Langhantel Zusatzmuster 15",
    "slug": "bulk-bb-pattern-extra-15",
    "description": "Langhantel-Grundlagenmuster 15: stabiler Rumpf, volle Kontrolle der Bewegung.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "GLUTES",
      "HAMSTRINGS"
    ],
    "cautionPainZones": [
      "LOWER_BACK",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 120,
    "isTimeBased": false
  },
  {
    "name": "Langhantel Zusatzmuster 16",
    "slug": "bulk-bb-pattern-extra-16",
    "description": "Langhantel-Grundlagenmuster 16: stabiler Rumpf, volle Kontrolle der Bewegung.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "GLUTES",
      "HAMSTRINGS"
    ],
    "cautionPainZones": [
      "LOWER_BACK",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 120,
    "isTimeBased": false
  },
  {
    "name": "Langhantel Zusatzmuster 17",
    "slug": "bulk-bb-pattern-extra-17",
    "description": "Langhantel-Grundlagenmuster 17: stabiler Rumpf, volle Kontrolle der Bewegung.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "GLUTES",
      "HAMSTRINGS"
    ],
    "cautionPainZones": [
      "LOWER_BACK",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 120,
    "isTimeBased": false
  },
  {
    "name": "Langhantel Zusatzmuster 18",
    "slug": "bulk-bb-pattern-extra-18",
    "description": "Langhantel-Grundlagenmuster 18: stabiler Rumpf, volle Kontrolle der Bewegung.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "GLUTES",
      "HAMSTRINGS"
    ],
    "cautionPainZones": [
      "LOWER_BACK",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 120,
    "isTimeBased": false
  },
  {
    "name": "Langhantel Zusatzmuster 19",
    "slug": "bulk-bb-pattern-extra-19",
    "description": "Langhantel-Grundlagenmuster 19: stabiler Rumpf, volle Kontrolle der Bewegung.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "GLUTES",
      "HAMSTRINGS"
    ],
    "cautionPainZones": [
      "LOWER_BACK",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 120,
    "isTimeBased": false
  },
  {
    "name": "Langhantel Zusatzmuster 20",
    "slug": "bulk-bb-pattern-extra-20",
    "description": "Langhantel-Grundlagenmuster 20: stabiler Rumpf, volle Kontrolle der Bewegung.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "GLUTES",
      "HAMSTRINGS"
    ],
    "cautionPainZones": [
      "LOWER_BACK",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 120,
    "isTimeBased": false
  },
  {
    "name": "Langhantel Zusatzmuster 21",
    "slug": "bulk-bb-pattern-extra-21",
    "description": "Langhantel-Grundlagenmuster 21: stabiler Rumpf, volle Kontrolle der Bewegung.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "GLUTES",
      "HAMSTRINGS"
    ],
    "cautionPainZones": [
      "LOWER_BACK",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 120,
    "isTimeBased": false
  },
  {
    "name": "Langhantel Zusatzmuster 22",
    "slug": "bulk-bb-pattern-extra-22",
    "description": "Langhantel-Grundlagenmuster 22: stabiler Rumpf, volle Kontrolle der Bewegung.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "GLUTES",
      "HAMSTRINGS"
    ],
    "cautionPainZones": [
      "LOWER_BACK",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 120,
    "isTimeBased": false
  },
  {
    "name": "Langhantel Zusatzmuster 23",
    "slug": "bulk-bb-pattern-extra-23",
    "description": "Langhantel-Grundlagenmuster 23: stabiler Rumpf, volle Kontrolle der Bewegung.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "GLUTES",
      "HAMSTRINGS"
    ],
    "cautionPainZones": [
      "LOWER_BACK",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 120,
    "isTimeBased": false
  },
  {
    "name": "Langhantel Zusatzmuster 24",
    "slug": "bulk-bb-pattern-extra-24",
    "description": "Langhantel-Grundlagenmuster 24: stabiler Rumpf, volle Kontrolle der Bewegung.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "GLUTES",
      "HAMSTRINGS"
    ],
    "cautionPainZones": [
      "LOWER_BACK",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 120,
    "isTimeBased": false
  },
  {
    "name": "Langhantel Zusatzmuster 25",
    "slug": "bulk-bb-pattern-extra-25",
    "description": "Langhantel-Grundlagenmuster 25: stabiler Rumpf, volle Kontrolle der Bewegung.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "GLUTES",
      "HAMSTRINGS"
    ],
    "cautionPainZones": [
      "LOWER_BACK",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 120,
    "isTimeBased": false
  },
  {
    "name": "Langhantel Zusatzmuster 26",
    "slug": "bulk-bb-pattern-extra-26",
    "description": "Langhantel-Grundlagenmuster 26: stabiler Rumpf, volle Kontrolle der Bewegung.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "GLUTES",
      "HAMSTRINGS"
    ],
    "cautionPainZones": [
      "LOWER_BACK",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 120,
    "isTimeBased": false
  },
  {
    "name": "Langhantel Zusatzmuster 27",
    "slug": "bulk-bb-pattern-extra-27",
    "description": "Langhantel-Grundlagenmuster 27: stabiler Rumpf, volle Kontrolle der Bewegung.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "GLUTES",
      "HAMSTRINGS"
    ],
    "cautionPainZones": [
      "LOWER_BACK",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 120,
    "isTimeBased": false
  },
  {
    "name": "Langhantel Zusatzmuster 28",
    "slug": "bulk-bb-pattern-extra-28",
    "description": "Langhantel-Grundlagenmuster 28: stabiler Rumpf, volle Kontrolle der Bewegung.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "GLUTES",
      "HAMSTRINGS"
    ],
    "cautionPainZones": [
      "LOWER_BACK",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 120,
    "isTimeBased": false
  },
  {
    "name": "Langhantel Zusatzmuster 29",
    "slug": "bulk-bb-pattern-extra-29",
    "description": "Langhantel-Grundlagenmuster 29: stabiler Rumpf, volle Kontrolle der Bewegung.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "GLUTES",
      "HAMSTRINGS"
    ],
    "cautionPainZones": [
      "LOWER_BACK",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 120,
    "isTimeBased": false
  },
  {
    "name": "Langhantel Zusatzmuster 30",
    "slug": "bulk-bb-pattern-extra-30",
    "description": "Langhantel-Grundlagenmuster 30: stabiler Rumpf, volle Kontrolle der Bewegung.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "GLUTES",
      "HAMSTRINGS"
    ],
    "cautionPainZones": [
      "LOWER_BACK",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 120,
    "isTimeBased": false
  },
  {
    "name": "Langhantel Zusatzmuster 31",
    "slug": "bulk-bb-pattern-extra-31",
    "description": "Langhantel-Grundlagenmuster 31: stabiler Rumpf, volle Kontrolle der Bewegung.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "GLUTES",
      "HAMSTRINGS"
    ],
    "cautionPainZones": [
      "LOWER_BACK",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 120,
    "isTimeBased": false
  },
  {
    "name": "Langhantel Zusatzmuster 32",
    "slug": "bulk-bb-pattern-extra-32",
    "description": "Langhantel-Grundlagenmuster 32: stabiler Rumpf, volle Kontrolle der Bewegung.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "GLUTES",
      "HAMSTRINGS"
    ],
    "cautionPainZones": [
      "LOWER_BACK",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 120,
    "isTimeBased": false
  },
  {
    "name": "Langhantel Zusatzmuster 33",
    "slug": "bulk-bb-pattern-extra-33",
    "description": "Langhantel-Grundlagenmuster 33: stabiler Rumpf, volle Kontrolle der Bewegung.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "GLUTES",
      "HAMSTRINGS"
    ],
    "cautionPainZones": [
      "LOWER_BACK",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 120,
    "isTimeBased": false
  },
  {
    "name": "Langhantel Zusatzmuster 34",
    "slug": "bulk-bb-pattern-extra-34",
    "description": "Langhantel-Grundlagenmuster 34: stabiler Rumpf, volle Kontrolle der Bewegung.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "GLUTES",
      "HAMSTRINGS"
    ],
    "cautionPainZones": [
      "LOWER_BACK",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 120,
    "isTimeBased": false
  },
  {
    "name": "Langhantel Zusatzmuster 35",
    "slug": "bulk-bb-pattern-extra-35",
    "description": "Langhantel-Grundlagenmuster 35: stabiler Rumpf, volle Kontrolle der Bewegung.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "GLUTES",
      "HAMSTRINGS"
    ],
    "cautionPainZones": [
      "LOWER_BACK",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 120,
    "isTimeBased": false
  },
  {
    "name": "Langhantel Zusatzmuster 36",
    "slug": "bulk-bb-pattern-extra-36",
    "description": "Langhantel-Grundlagenmuster 36: stabiler Rumpf, volle Kontrolle der Bewegung.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "GLUTES",
      "HAMSTRINGS"
    ],
    "cautionPainZones": [
      "LOWER_BACK",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 120,
    "isTimeBased": false
  },
  {
    "name": "Langhantel Zusatzmuster 37",
    "slug": "bulk-bb-pattern-extra-37",
    "description": "Langhantel-Grundlagenmuster 37: stabiler Rumpf, volle Kontrolle der Bewegung.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "GLUTES",
      "HAMSTRINGS"
    ],
    "cautionPainZones": [
      "LOWER_BACK",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 120,
    "isTimeBased": false
  },
  {
    "name": "Langhantel Zusatzmuster 38",
    "slug": "bulk-bb-pattern-extra-38",
    "description": "Langhantel-Grundlagenmuster 38: stabiler Rumpf, volle Kontrolle der Bewegung.",
    "difficulty": "INTERMEDIATE",
    "exerciseType": "STRENGTH",
    "equipment": [
      "BARBELL"
    ],
    "primaryMuscles": [
      "BACK"
    ],
    "secondaryMuscles": [
      "GLUTES",
      "HAMSTRINGS"
    ],
    "cautionPainZones": [
      "LOWER_BACK",
      "SHOULDER"
    ],
    "repMin": 8,
    "repMax": 15,
    "defaultSets": 3,
    "defaultRestSec": 120,
    "isTimeBased": false
  }
];
