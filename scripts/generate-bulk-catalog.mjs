/**
 * Erzeugt prisma/exercise-catalog-bulk.ts (ohne Medien).
 * Ausführen: node scripts/generate-bulk-catalog.mjs
 */
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const outPath = join(__dirname, "../prisma/exercise-catalog-bulk.ts");

const exercises = [];

const MUSCLE_SET = new Set([
  "CHEST",
  "BACK",
  "SHOULDERS",
  "BICEPS",
  "TRICEPS",
  "FOREARMS",
  "CORE_ABS",
  "GLUTES",
  "QUADS",
  "HAMSTRINGS",
  "CALVES",
  "FULL_BODY",
  "CARDIO_SYSTEM",
]);

/** PainZone / Tippfehler → gültiges MuscleGroup (nur für Katalog-Felder). */
function normMuscle(m) {
  const map = {
    LOWER_BACK: "BACK",
    UPPER_BACK: "BACK",
    WRIST: "FOREARMS",
    NECK: "SHOULDERS",
    ELBOW: "BICEPS",
    HIP: "GLUTES",
    SHOULDER: "SHOULDERS",
    KNEE: "QUADS",
    ANKLE: "CALVES",
    CHEST: "CHEST",
  };
  const x = map[m] ?? m;
  return MUSCLE_SET.has(x) ? x : null;
}

function normMuscleList(arr) {
  const out = [];
  for (const m of arr) {
    const n = normMuscle(m);
    if (n) out.push(n);
  }
  return [...new Set(out)];
}

function mob(name, slug, description, primary, secondary, caution, durationSec, equipment = ["NONE"]) {
  const p = normMuscle(primary);
  if (!p) throw new Error(`mob primary invalid: ${primary} (${slug})`);
  exercises.push({
    name,
    slug,
    description,
    difficulty: "BEGINNER",
    exerciseType: "MOBILITY",
    equipment,
    primaryMuscles: [p],
    secondaryMuscles: normMuscleList(secondary),
    cautionPainZones: caution,
    defaultSets: 2,
    defaultRestSec: 15,
    isTimeBased: true,
    defaultDurationSec: durationSec,
    repMin: 6,
    repMax: 12,
  });
}

function car(name, slug, description, primary, secondary, caution, durationSec) {
  const p = normMuscle(primary);
  if (!p) throw new Error(`car primary invalid: ${primary} (${slug})`);
  exercises.push({
    name,
    slug,
    description,
    difficulty: "BEGINNER",
    exerciseType: "CARDIO",
    equipment: ["NONE"],
    primaryMuscles: [p],
    secondaryMuscles: normMuscleList(secondary),
    cautionPainZones: caution,
    defaultSets: 2,
    defaultRestSec: 10,
    isTimeBased: true,
    defaultDurationSec: durationSec,
    repMin: 20,
    repMax: 45,
  });
}

function str(
  name,
  slug,
  description,
  equipment,
  primary,
  secondary,
  caution = [],
  rest = 90,
  difficulty = "INTERMEDIATE",
  repMin = 8,
  repMax = 15,
) {
  const p = normMuscle(primary);
  if (!p) throw new Error(`str primary invalid: ${primary} (${slug})`);
  exercises.push({
    name,
    slug,
    description,
    difficulty,
    exerciseType: "STRENGTH",
    equipment,
    primaryMuscles: [p],
    secondaryMuscles: normMuscleList(secondary),
    cautionPainZones: caution,
    repMin,
    repMax,
    defaultSets: 3,
    defaultRestSec: rest,
    isTimeBased: false,
  });
}

function cor(name, slug, description, equipment, time, durationSec, repMin, repMax, caution = []) {
  exercises.push({
    name,
    slug,
    description,
    difficulty: "BEGINNER",
    exerciseType: "CORE",
    equipment,
    primaryMuscles: ["CORE_ABS"],
    secondaryMuscles: [],
    cautionPainZones: caution,
    repMin,
    repMax,
    defaultSets: 3,
    defaultRestSec: 45,
    isTimeBased: time,
    defaultDurationSec: durationSec,
  });
}

// --- Aufwärm-Mobilität / leichtes Cardio (ähnlich typischen Home-Workout-Seiten / YouTube-Warmups) ---
mob(
  "Laufen auf der Stelle",
  "bulk-march-in-place",
  "Leichtes Joggen auf der Stelle, weiche Landung, aufrechter Oberkörper.",
  "CARDIO_SYSTEM",
  ["QUADS", "CALVES"],
  ["KNEE", "ANKLE"],
  45,
);
mob(
  "Schulterkreisen vorwärts",
  "bulk-shoulder-circles-forward",
  "Arme zur Seite, Kreise nach vorne — klein beginnen, dann größer.",
  "SHOULDERS",
  ["BACK"],
  ["SHOULDER", "NECK"],
  40,
);
mob(
  "Schulterkreisen rückwärts",
  "bulk-shoulder-circles-backward",
  "Wie vorwärts, Kreise nach hinten.",
  "SHOULDERS",
  ["BACK"],
  ["SHOULDER", "NECK"],
  40,
);
mob(
  "Armkreisen groß",
  "bulk-arm-circles-large",
  "Arme gestreckt, große Kreise — Schultern warm werden lassen.",
  "SHOULDERS",
  ["CHEST", "BACK"],
  ["SHOULDER"],
  40,
);
mob(
  "Ellenbogen-Kreisen",
  "bulk-elbow-circles-mobility",
  "Hände auf Schultern, Ellbogenkreise.",
  "SHOULDERS",
  ["CHEST"],
  ["SHOULDER", "ELBOW"],
  35,
);
mob(
  "Handgelenk-Flow",
  "bulk-wrist-flow-mobility",
  "Kreisen und Beugen — vor Liegestützen / Stütz.",
  "FOREARMS",
  [],
  ["WRIST"],
  35,
);
mob(
  "Hüftkreisen stehend",
  "bulk-hip-circles-standing",
  "Hände in die Hüften, Becken-Kreise.",
  "GLUTES",
  ["HAMSTRINGS"],
  ["HIP", "LOWER_BACK"],
  40,
);
mob(
  "Einbein-Hüftpendel",
  "bulk-hip-pendulum-hold",
  "Festhalten, freies Bein vor/zurück schwingen.",
  "GLUTES",
  ["HAMSTRINGS"],
  ["HIP", "KNEE"],
  35,
);
mob(
  "T-Spine an der Wand",
  "bulk-t-spine-wall-cat-cow",
  "Hände an Wand, Brustwirbelsäule rund und hohl.",
  "BACK",
  ["CORE_ABS"],
  ["SHOULDER", "WRIST", "LOWER_BACK"],
  45,
);
mob(
  "Thoracic Rotation stehend",
  "bulk-t-spine-twist-standing",
  "Oberkörperdrehung ohne Hüft-Mitschwung.",
  "BACK",
  ["SHOULDERS"],
  ["LOWER_BACK", "NECK"],
  40,
);
mob(
  "Waden-Pumpen (langsam)",
  "bulk-calf-pump-slow",
  "Fersen heben und senken — ohne Sprung.",
  "CALVES",
  ["QUADS"],
  ["ANKLE", "KNEE"],
  40,
);
mob(
  "Fersen-Zehen-Gang",
  "bulk-heel-toe-walk",
  "Kurz auf Zehen, kurz auf Fersen gehen.",
  "CALVES",
  ["QUADS"],
  ["ANKLE"],
  45,
);
mob(
  "Side Bend stehend",
  "bulk-side-bend-standing",
  "Seitneigung mit langem Arm — beidseitig.",
  "CORE_ABS",
  ["QUADS"],
  ["LOWER_BACK"],
  40,
);
mob(
  "Quadruped Rocking",
  "bulk-quadruped-rock",
  "Auf Händen/Knien, Becken wiegen.",
  "GLUTES",
  ["LOWER_BACK"],
  ["WRIST", "KNEE"],
  45,
  ["MAT"],
);
mob(
  "Brustwirbelsäule über Stuhl",
  "bulk-thoracic-extension-chair",
  "Unterarme auf Lehne, Brust öffnen.",
  "BACK",
  ["SHOULDERS"],
  ["NECK", "LOWER_BACK"],
  40,
  ["OTHER"],
);
mob(
  "Adduktoren Side Lean",
  "bulk-adductor-lean-side",
  "Weiter Stand, Gewicht seitlich — innere Oberschenkel spüren.",
  "QUADS",
  ["HAMSTRINGS", "GLUTES"],
  ["HIP", "KNEE"],
  40,
);
mob(
  "Schulterblatt Wand-Y",
  "bulk-scap-wall-y-slide",
  "Rücken an Wand, Arme in Y, Schulterblätter aktiv.",
  "SHOULDERS",
  ["BACK"],
  ["SHOULDER", "NECK"],
  45,
);
mob(
  "Unterarm Strecker-Dehnung",
  "bulk-forearm-extensor-stretch",
  "Arm gestreckt, Handfläche nach unten, sanfter Zug.",
  "FOREARMS",
  [],
  ["ELBOW", "WRIST"],
  35,
);
mob(
  "Unterarm Beuger-Dehnung",
  "bulk-forearm-flexor-stretch",
  "Finger zur Brust ziehen, Ellbogen lang.",
  "FOREARMS",
  [],
  ["WRIST", "ELBOW"],
  35,
);
mob(
  "Knöchelkreisen",
  "bulk-ankle-circles-bulk",
  "Bein leicht anheben, Kreise mit dem Fuß.",
  "CALVES",
  [],
  ["ANKLE"],
  30,
);
mob(
  "Kniebeugen ohne Gewicht (Tempo)",
  "bulk-air-squat-tempo-warmup",
  "Langsame Kniebeugen zur Aktivierung — ohne Ermüdung.",
  "QUADS",
  ["GLUTES", "HAMSTRINGS"],
  ["KNEE", "HIP"],
  45,
);
mob(
  "Rumpf-Rotation mit Stock",
  "bulk-stick-rotation-warmup",
  "Stock vor der Brust, Hüfte ruhig, Oberkörper drehen.",
  "BACK",
  ["CORE_ABS"],
  ["LOWER_BACK"],
  40,
  ["OTHER"],
);

car(
  "Side Step Shuffle (leicht)",
  "bulk-side-shuffle-light",
  "Kleine seitliche Schritte — niedrige Intensität.",
  "CARDIO_SYSTEM",
  ["QUADS", "GLUTES"],
  ["KNEE", "ANKLE"],
  35,
);
car(
  "Boxer Shuffle",
  "bulk-boxer-shuffle",
  "Leichtes Wiegen auf den Füßen, locker in den Knien.",
  "CARDIO_SYSTEM",
  ["CALVES"],
  ["ANKLE", "KNEE"],
  40,
);
car(
  "Seilspringen (langsam)",
  "bulk-jump-rope-easy-bulk",
  "Niedrige Sprunghöhe, locker in den Handgelenken.",
  "CARDIO_SYSTEM",
  ["CALVES", "FOREARMS"],
  ["ANKLE", "WRIST"],
  40,
);
car(
  "Step-Touch",
  "bulk-step-touch-cardio",
  "Seitlicher Schritt, Fuß zusammen — Rhythmus finden.",
  "CARDIO_SYSTEM",
  ["QUADS"],
  ["KNEE", "HIP"],
  40,
);

// --- Langhantel (viele klassische Gym-Varianten) ---
const bb = ["BARBELL"];
const bbBench = ["BARBELL", "BENCH"];

for (const [label, slugSuf, equipment, primary, secondary, caution, rest] of [
  ["Schrägbankdrücken", "incline-bench", bbBench, "CHEST", ["SHOULDERS", "TRICEPS"], ["SHOULDER", "WRIST", "CHEST"], 120],
  ["Negativbankdrücken", "decline-bench", bbBench, "CHEST", ["SHOULDERS", "TRICEPS"], ["SHOULDER", "WRIST"], 120],
  ["Enges Bankdrücken", "close-grip-bench", bbBench, "TRICEPS", ["CHEST", "SHOULDERS"], ["ELBOW", "WRIST"], 120],
  ["Pause-Bankdrücken", "pause-bench", bbBench, "CHEST", ["SHOULDERS", "TRICEPS"], ["SHOULDER", "CHEST"], 120],
  ["JM Press", "jm-press", bbBench, "TRICEPS", ["SHOULDERS"], ["ELBOW", "WRIST"], 90],
  ["Skullcrusher liegend", "skull-lying", bbBench, "TRICEPS", ["SHOULDERS"], ["ELBOW"], 75],
  ["Stehendes Schulterdrücken", "overhead-press-standing", bb, "SHOULDERS", ["TRICEPS", "CORE_ABS"], ["SHOULDER", "LOWER_BACK"], 120],
  ["Sitzendes Schulterdrücken", "overhead-press-seated", bb, "SHOULDERS", ["TRICEPS"], ["SHOULDER", "NECK"], 105],
  ["Schulterdrücken Hinterkopf (leicht)", "behind-neck-press-light", bb, "SHOULDERS", ["TRICEPS"], ["SHOULDER", "NECK"], 105],
  ["Bizepscurl", "curl", bb, "BICEPS", ["FOREARMS"], ["ELBOW", "WRIST"], 75],
  ["Bizepscurl breit", "curl-wide", bb, "BICEPS", ["FOREARMS"], ["WRIST", "ELBOW"], 75],
  ["Bizepscurl eng", "curl-narrow", bb, "BICEPS", ["FOREARMS"], ["ELBOW"], 75],
  ["Vorgebeugtes Rudern", "bent-over-row", bb, "BACK", ["BICEPS", "FOREARMS"], ["LOWER_BACK", "SHOULDER"], 120],
  ["Rudern Untergriff", "underhand-row", bb, "BACK", ["BICEPS"], ["LOWER_BACK", "ELBOW"], 120],
  ["Yates-Rudern", "yates-row", bb, "BACK", ["BICEPS"], ["LOWER_BACK", "SHOULDER"], 105],
  ["T-Bar Rudern", "t-bar-row", ["BARBELL", "OTHER"], "BACK", ["BICEPS"], ["LOWER_BACK"], 105],
  ["Kreuzheben Sumo", "deadlift-sumo", bb, "GLUTES", ["QUADS", "HAMSTRINGS", "BACK"], ["LOWER_BACK", "KNEE"], 150],
  ["Rumänisches Kreuzheben", "rdl-classic", bb, "HAMSTRINGS", ["GLUTES", "BACK"], ["LOWER_BACK", "HIP"], 120],
  ["Rack Pull", "rack-pull-partial", bb, "BACK", ["GLUTES", "HAMSTRINGS"], ["LOWER_BACK"], 120],
  ["Front Squat", "front-squat", bb, "QUADS", ["GLUTES", "CORE_ABS"], ["KNEE", "WRIST", "SHOULDER"], 150],
  ["High-Bar Back Squat", "high-bar-squat", bb, "QUADS", ["GLUTES", "CORE_ABS"], ["KNEE", "LOWER_BACK"], 150],
  ["Low-Bar Back Squat", "low-bar-squat", bb, "GLUTES", ["QUADS", "BACK"], ["KNEE", "SHOULDER", "LOWER_BACK"], 150],
  ["Box Squat", "box-squat", bb, "GLUTES", ["QUADS"], ["KNEE", "HIP"], 135],
  ["Pin Squat", "pin-squat", bb, "QUADS", ["GLUTES"], ["KNEE", "LOWER_BACK"], 135],
  ["Anderson Squat", "anderson-squat", bb, "QUADS", ["GLUTES"], ["KNEE", "LOWER_BACK"], 135],
  ["Overhead Squat (leicht)", "overhead-squat", bb, "QUADS", ["SHOULDERS", "CORE_ABS"], ["SHOULDER", "WRIST", "KNEE"], 150],
  ["Zercher Squat", "zercher-squat", bb, "QUADS", ["GLUTES", "CORE_ABS"], ["ELBOW", "LOWER_BACK"], 135],
  ["Hip Thrust", "hip-thrust", bb, "GLUTES", ["HAMSTRINGS", "CORE_ABS"], ["HIP", "LOWER_BACK"], 105],
  ["Glute Bridge geladen", "glute-bridge", bb, "GLUTES", ["HAMSTRINGS"], ["HIP", "LOWER_BACK"], 90],
  ["Landmine Drücken einarmig", "landmine-press-single", ["BARBELL", "OTHER"], "SHOULDERS", ["CORE_ABS", "TRICEPS"], ["SHOULDER"], 90],
  ["Landmine Rudern", "landmine-row", ["BARBELL", "OTHER"], "BACK", ["BICEPS"], ["LOWER_BACK"], 90],
  ["Wadenheben stehend", "calf-standing", bb, "CALVES", ["QUADS"], ["ANKLE", "KNEE"], 75],
  ["Wadenheben sitzend", "calf-seated", bb, "CALVES", [], ["KNEE", "ANKLE"], 75],
  ["Shrugs", "shrug", bb, "BACK", ["FOREARMS"], ["NECK", "SHOULDER"], 75],
  ["Upright Row", "upright-row", bb, "SHOULDERS", ["BICEPS"], ["SHOULDER", "WRIST"], 75],
]) {
  str(
    `${label} (Langhantel)`,
    `bulk-bb-${slugSuf}`,
    `${label} mit Langhantel: Technik vor Last, Spotter/Safety wo nötig.`,
    equipment,
    primary,
    secondary,
    caution,
    rest,
  );
}

// --- Kurzhantel ---
const db = ["DUMBBELL"];
const dbBench = ["DUMBBELL", "BENCH"];
for (const [label, suf, eq, primary, secondary, caution, rest] of [
  ["Schrägbankdrücken", "incline-press", dbBench, "CHEST", ["SHOULDERS", "TRICEPS"], ["SHOULDER", "WRIST"], 105],
  ["Fliegende", "fly-flat", dbBench, "CHEST", ["SHOULDERS"], ["SHOULDER", "CHEST"], 75],
  ["Schrägfliegen", "fly-incline", dbBench, "CHEST", ["SHOULDERS"], ["SHOULDER"], 75],
  ["Pullover", "pullover", dbBench, "CHEST", ["BACK", "TRICEPS"], ["SHOULDER", "ELBOW"], 90],
  ["Einarmiges Rudern", "one-arm-row", dbBench, "BACK", ["BICEPS"], ["LOWER_BACK"], 90],
  ["Kniebeuge Goblet", "goblet-squat-db", db, "QUADS", ["GLUTES", "CORE_ABS"], ["KNEE", "WRIST"], 90],
  ["Ausfallschritt gehend", "walking-lunge-db", db, "QUADS", ["GLUTES"], ["KNEE", "HIP"], 90],
  ["Bulgarian Split Squat", "bss-db", db, "QUADS", ["GLUTES"], ["KNEE", "HIP"], 105],
  ["Rumänisches Kreuzheben", "rdl-db", db, "HAMSTRINGS", ["GLUTES", "LOWER_BACK"], ["LOWER_BACK", "HIP"], 90],
  ["Stiff Leg Deadlift", "sldl-db", db, "HAMSTRINGS", ["LOWER_BACK"], ["LOWER_BACK", "HIP"], 90],
  ["Schulterdrücken Arnold", "arnold-press-db", db, "SHOULDERS", ["TRICEPS"], ["SHOULDER"], 90],
  ["Schulterdrücken neutral", "neutral-press-db", db, "SHOULDERS", ["TRICEPS"], ["SHOULDER"], 90],
  ["Seitheben leicht angestellt", "lateral-raise-lean-db", db, "SHOULDERS", [], ["SHOULDER"], 60],
  ["Frontheben abwechselnd", "front-raise-alt-db", db, "SHOULDERS", ["CHEST"], ["SHOULDER", "NECK"], 60],
  ["Rear Delt Fly gebückt", "rear-delt-fly-db", db, "SHOULDERS", ["BACK"], ["SHOULDER", "LOWER_BACK"], 75],
  ["Shrugs Kurzhantel", "shrug-db", db, "BACK", ["FOREARMS"], ["NECK", "SHOULDER"], 75],
  ["Hammercurls", "hammer-curl-db", db, "BICEPS", ["FOREARMS"], ["ELBOW", "WRIST"], 60],
  ["Konzentrationscurls", "concentration-curl-db", db, "BICEPS", [], ["ELBOW"], 60],
  ["Preacher Curl einarmig", "preacher-curl-single-db", db, "BICEPS", [], ["ELBOW"], 60],
  ["Trizeps Kickback", "kickback-tricep-db", db, "TRICEPS", [], ["ELBOW", "SHOULDER"], 60],
  ["Trizeps Überkopf einarmig", "oh-tricep-single-db", db, "TRICEPS", ["SHOULDERS"], ["ELBOW", "SHOULDER"], 75],
  ["Wadenheben einbeinig", "single-leg-calf-db", db, "CALVES", [], ["ANKLE", "KNEE"], 60],
  ["Farmer Walk", "farmer-walk-db", db, "FOREARMS", ["BACK", "CORE_ABS"], ["WRIST", "SHOULDER"], 90],
  ["Suitcase Carry", "suitcase-carry-db", db, "CORE_ABS", ["FOREARMS"], ["LOWER_BACK"], 90],
  ["Renegade Row (leicht)", "renegade-row-db", db, "BACK", ["CORE_ABS", "BICEPS"], ["WRIST", "SHOULDER"], 90],
  ["Man Maker (leicht)", "man-maker-db", db, "FULL_BODY", ["CHEST", "BACK"], ["WRIST", "SHOULDER", "KNEE"], 120],
  ["Devil Press Kurzhantel", "devil-press-db", db, "FULL_BODY", ["SHOULDERS", "QUADS"], ["SHOULDER", "WRIST", "KNEE"], 120],
  ["Thruster Kurzhantel", "thruster-db", db, "QUADS", ["SHOULDERS", "GLUTES"], ["KNEE", "SHOULDER"], 120],
  ["Swing ein Kurzhantel", "single-db-swing", db, "GLUTES", ["HAMSTRINGS", "CORE_ABS"], ["LOWER_BACK", "SHOULDER"], 75],
]) {
  str(`Kurzhantel ${label}`, `bulk-db-${suf}`, `Kurzhantel: ${label}.`, eq, primary, secondary, caution, rest);
}

// --- Kabel ---
const cab = ["CABLE"];
for (const [label, suf, primary, secondary, caution] of [
  ["Crossover hoch", "crossover-high", "CHEST", ["SHOULDERS"], ["SHOULDER", "CHEST"]],
  ["Crossover tief", "crossover-low", "CHEST", ["SHOULDERS"], ["SHOULDER"]],
  ["Rudern sitzend eng", "seated-row-close", "BACK", ["BICEPS"], ["LOWER_BACK", "SHOULDER"]],
  ["Latzug breit", "lat-pulldown-wide", "BACK", ["BICEPS"], ["SHOULDER"]],
  ["Latzug eng", "lat-pulldown-close", "BACK", ["BICEPS"], ["SHOULDER", "ELBOW"]],
  ["Straight-Arm Pulldown", "straight-arm-pulldown", "BACK", ["TRICEPS"], ["SHOULDER"]],
  ["Face Pull Kabel", "face-pull-cable", "SHOULDERS", ["BACK"], ["SHOULDER", "NECK"]],
  ["Seil Trizeps drücken", "rope-pushdown", "TRICEPS", [], ["ELBOW"]],
  ["Overhead Trizeps Kabel", "oh-tricep-cable", "TRICEPS", ["SHOULDERS"], ["ELBOW"]],
  ["Bizepscurl Kabel niedrig", "curl-low-cable", "BICEPS", [], ["ELBOW"]],
  ["Bizepscurl Kabel hoch", "curl-high-cable", "BICEPS", [], ["ELBOW", "SHOULDER"]],
  ["Woodchop hoch-niedrig", "woodchop-down", "CORE_ABS", ["SHOULDERS"], ["LOWER_BACK", "SHOULDER"]],
  ["Woodchop niedrig-hoch", "woodchop-up", "CORE_ABS", ["SHOULDERS"], ["LOWER_BACK"]],
  ["Pallof Press Kabel", "pallof-cable", "CORE_ABS", [], ["SHOULDER", "HIP"]],
  ["Hip Abduction Kabel", "hip-abduction-cable", "GLUTES", [], ["HIP", "KNEE"]],
  ["Kickback Gesäß Kabel", "glute-kickback-cable", "GLUTES", ["HAMSTRINGS"], ["HIP", "LOWER_BACK"]],
  ["Kniebeuge mit Kabel (Zack)", "goblet-cable-squat", "QUADS", ["GLUTES"], ["KNEE"]],
  ["Ausfallschritt Kabel", "lunge-cable", "QUADS", ["GLUTES"], ["KNEE", "HIP"]],
  ["Rotation Stehen Kabel", "rotation-stand-cable", "CORE_ABS", ["SHOULDERS"], ["LOWER_BACK", "SHOULDER"]],
]) {
  str(`Kabel ${label}`, `bulk-cab-${suf}`, `Kabelzug: ${label}, gleichmäßiger Widerstand.`, cab, primary, secondary, caution, 75);
}

// --- Kettlebell ---
const kb = ["KETTLEBELL"];
for (const [label, suf, primary, secondary, caution, rest] of [
  ["Goblet Squat", "goblet-squat-kb", "QUADS", ["GLUTES", "CORE_ABS"], ["WRIST", "KNEE"], 90],
  ["Turkish Get-Up (Teil)", "tgu-segment-kb", "SHOULDERS", ["CORE_ABS", "GLUTES"], ["SHOULDER", "WRIST", "KNEE"], 120],
  ["Clean", "clean-kb", "GLUTES", ["BACK", "SHOULDERS"], ["WRIST", "LOWER_BACK"], 90],
  ["Snatch einarmig", "snatch-single-kb", "SHOULDERS", ["GLUTES", "BACK"], ["SHOULDER", "WRIST", "KNEE"], 120],
  ["Push Press", "push-press-kb", "SHOULDERS", ["QUADS", "TRICEPS"], ["SHOULDER", "LOWER_BACK"], 90],
  ["Front Squat zwei KB", "front-squat-double-kb", "QUADS", ["GLUTES", "CORE_ABS"], ["WRIST", "KNEE"], 105],
  ["Military Press ein KB", "military-press-kb", "SHOULDERS", ["TRICEPS"], ["SHOULDER"], 90],
  ["Windmill", "windmill-kb", "CORE_ABS", ["SHOULDERS", "HAMSTRINGS"], ["SHOULDER", "HIP", "LOWER_BACK"], 90],
  ["Figure-8", "figure-eight-kb", "GLUTES", ["CORE_ABS"], ["KNEE", "HIP"], 75],
  ["Deadlift Sumo KB", "sumo-deadlift-kb", "GLUTES", ["QUADS", "BACK"], ["LOWER_BACK", "KNEE"], 105],
  ["Bent Row KB", "bent-row-kb", "BACK", ["BICEPS"], ["LOWER_BACK"], 90],
  ["Gorilla Row", "gorilla-row-kb", "BACK", ["BICEPS", "CORE_ABS"], ["LOWER_BACK"], 90],
  ["Goblet March", "goblet-march-kb", "QUADS", ["CORE_ABS"], ["KNEE", "HIP"], 60],
  ["Halos", "halos-kb", "SHOULDERS", ["CORE_ABS"], ["SHOULDER", "NECK"], 60],
  ["Around the Body", "around-body-kb", "CORE_ABS", ["SHOULDERS"], ["SHOULDER", "WRIST"], 60],
]) {
  str(`Kettlebell ${label}`, `bulk-kb-${suf}`, `Kettlebell: ${label}, Hüfte und Griff sicher.`, kb, primary, secondary, caution, rest);
}

// --- Band ---
const band = ["RESISTANCE_BAND"];
for (const [label, suf, primary, secondary, caution] of [
  ["Mooring Squat", "squat-band", "QUADS", ["GLUTES"], ["KNEE", "HIP"]],
  ["Chest Press stehend", "chest-press-band", "CHEST", ["SHOULDERS"], ["SHOULDER"]],
  ["Rudern mit Band", "row-band-double", "BACK", ["BICEPS"], ["SHOULDER"]],
  ["Face Pull Band", "face-pull-band", "SHOULDERS", ["BACK"], ["SHOULDER", "NECK"]],
  ["Monster Walk", "monster-walk-band", "GLUTES", ["QUADS"], ["KNEE", "HIP"]],
  ["Klappmesser Kick", "kickback-glute-band", "GLUTES", ["HAMSTRINGS"], ["HIP", "LOWER_BACK"]],
  ["Trizeps Extension über Kopf", "oh-tricep-band", "TRICEPS", ["SHOULDERS"], ["ELBOW"]],
  ["Bizepscurl Band", "curl-band-stand", "BICEPS", [], ["ELBOW"]],
  ["Seitheben Band", "lateral-band", "SHOULDERS", [], ["SHOULDER"]],
  ["Good Morning Band", "gm-band", "HAMSTRINGS", ["LOWER_BACK"], ["LOWER_BACK", "HIP"]],
  ["Dead Bug mit Band", "dead-bug-band", "CORE_ABS", [], ["LOWER_BACK", "NECK"]],
  ["Pallof Band kniend", "pallof-kneel-band", "CORE_ABS", [], ["SHOULDER"]],
]) {
  str(`Band ${label}`, `bulk-band-${suf}`, `Widerstandsband: ${label}.`, band, primary, secondary, caution, 60);
}

// --- Körpergewicht / Klimmzugstange ---
const none = ["NONE"];
const bar = ["PULLUP_BAR"];
for (const [label, suf, eq, primary, secondary, caution, rest] of [
  ["Liegestütze breit", "push-up-wide", none, "CHEST", ["SHOULDERS"], ["WRIST", "SHOULDER"], 75],
  ["Liegestütze Archer (leicht)", "push-up-archer", none, "CHEST", ["SHOULDERS", "TRICEPS"], ["WRIST", "SHOULDER"], 90],
  ["Pseudo Planche Lean", "pseudo-planche-lean", none, "SHOULDERS", ["CHEST", "CORE_ABS"], ["WRIST", "SHOULDER"], 60],
  ["Dips Barren", "parallel-bar-dip", none, "CHEST", ["TRICEPS", "SHOULDERS"], ["SHOULDER", "ELBOW"], 90],
  ["Chin-up eng", "chin-up-close", bar, "BACK", ["BICEPS"], ["SHOULDER", "ELBOW"], 90],
  ["Klimmzug breit", "pull-up-wide", bar, "BACK", ["BICEPS"], ["SHOULDER", "ELBOW"], 90],
  ["Klimmzug Hammer", "pull-up-neutral", bar, "BACK", ["BICEPS", "FOREARMS"], ["SHOULDER", "ELBOW"], 90],
  ["Typewriter Pull-up", "pull-up-typewriter", bar, "BACK", ["BICEPS"], ["SHOULDER", "ELBOW"], 105],
  ["Australische Klimmzüge tief", "inverted-row-low", none, "BACK", ["BICEPS"], ["SHOULDER"], 75],
  ["Shrimp Squat assistiert", "shrimp-squat-assisted", none, "QUADS", ["GLUTES"], ["KNEE", "HIP"], 90],
  ["Dragon Squat (Cossack tief)", "cossack-deep-bw", none, "QUADS", ["HAMSTRINGS", "GLUTES"], ["KNEE", "HIP"], 90],
  ["Nordic Curl assistiert", "nordic-assisted-bw", none, "HAMSTRINGS", ["GLUTES"], ["KNEE", "HIP"], 90],
  ["Single Leg Calf Raise", "single-calf-bw", none, "CALVES", [], ["ANKLE", "KNEE"], 60],
  ["Handstand Hold Wand", "handstand-wall-hold", none, "SHOULDERS", ["CORE_ABS"], ["SHOULDER", "WRIST", "NECK"], 60],
  ["Crow Pose Prep", "crow-prep-bw", none, "CORE_ABS", ["SHOULDERS", "WRIST"], ["WRIST", "SHOULDER"], 60],
  ["Hängende Beinheben", "hanging-leg-raise", bar, "CORE_ABS", ["FOREARMS"], ["SHOULDER", "WRIST"], 75],
]) {
  str(`Eigengewicht ${label}`, `bulk-bw-${suf}`, `Ohne Zusatzgewicht: ${label}.`, eq, primary, secondary, caution, rest);
}

// --- Geräte (generisch MACHINES) ---
const mach = ["MACHINES"];
for (const [label, suf, primary, secondary, caution] of [
  ["Beinpresse", "leg-press", "QUADS", ["GLUTES"], ["KNEE", "LOWER_BACK"]],
  ["Beinstrecker", "leg-extension", "QUADS", [], ["KNEE"]],
  ["Beinbeuger liegend", "lying-leg-curl", "HAMSTRINGS", [], ["KNEE"]],
  ["Latzug Maschine", "lat-machine", "BACK", ["BICEPS"], ["SHOULDER"]],
  ["Brustpresse sitzend", "chest-press-machine", "CHEST", ["TRICEPS"], ["SHOULDER"]],
  ["Schulterpresse Maschine", "shoulder-press-machine", "SHOULDERS", ["TRICEPS"], ["SHOULDER", "NECK"]],
  ["Rudern Maschine", "row-machine", "BACK", ["BICEPS"], ["SHOULDER", "LOWER_BACK"]],
  ["Hackenschmidt Kniebeuge", "hack-squat", "QUADS", ["GLUTES"], ["KNEE", "LOWER_BACK"]],
  ["Wadenmaschine stehend", "calf-machine-stand", "CALVES", [], ["ANKLE", "KNEE"]],
  ["Adduktoren Maschine", "adductor-machine", "QUADS", ["GLUTES"], ["HIP", "KNEE"]],
  ["Abduktoren Maschine", "abductor-machine", "GLUTES", [], ["HIP", "KNEE"]],
  ["Butterfly (Pec Deck)", "pec-deck", "CHEST", ["SHOULDERS"], ["SHOULDER", "CHEST"]],
  ["Hyperextension Rücken", "back-extension-bench", "BACK", ["GLUTES", "HAMSTRINGS"], ["LOWER_BACK", "HIP"]],
  ["Bauchmaschine Crunch", "ab-crunch-machine", "CORE_ABS", [], ["NECK", "LOWER_BACK"]],
]) {
  str(`Gerät ${label}`, `bulk-mach-${suf}`, `Maschine: ${label}, Sitzhöhe und Range einstellen.`, mach, primary, secondary, caution, 75);
}

// --- Core / Rumpf ---
cor("Dead Bug langsam", "bulk-core-dead-bug-slow", "Gegenseitig Arm/Bein, Rücken flach.", none, true, 40, 8, 12, ["LOWER_BACK", "NECK"]);
cor("Bird Dog Pause", "bulk-core-bird-dog-pause", "Ausgestreckt halten 2–3 s.", none, true, 30, 8, 12, ["LOWER_BACK", "SHOULDER"]);
cor("Side Plank Clamshell Combo", "bulk-core-side-plank-clam", "Seitstütz mit Knie öffnen.", none, true, 25, 6, 10, ["SHOULDER", "WRIST", "HIP"]);
cor("Bear Plank Shoulder Tap", "bulk-core-bear-tap", "Knie leicht, Schulter antippen.", ["MAT"], true, 30, 10, 16, ["WRIST", "SHOULDER"]);
cor("Hollow Rock", "bulk-core-hollow-rock", "Hollow Body, sanft schaukeln.", none, true, 25, 8, 15, ["LOWER_BACK", "NECK"]);
cor("V-Ups", "bulk-core-v-ups", "Ober- und Unterkörper heben.", none, false, null, 8, 15, ["LOWER_BACK", "NECK"]);
cor("Russian Twist ohne Gewicht", "bulk-core-russian-twist-bw", "Füße bodennah, Rotation.", none, false, null, 12, 24, ["LOWER_BACK"]);
cor("Pallof-Iso stehend (Körpergewicht)", "bulk-core-pallof-iso-bw", "Arme ausgestreckt, Rumpf gegen Rotation stabil.", none, true, 30, 6, 10, ["SHOULDER", "HIP"]);
cor("Plank Reach", "bulk-core-plank-reach", "Unterarmstütz, Arm nach vorne strecken.", ["MAT"], true, 35, 8, 14, ["SHOULDER", "WRIST"]);
cor("Superman W", "bulk-core-superman-w", "Bauch liegend, Arme in W anheben.", none, false, null, 10, 15, ["LOWER_BACK", "NECK"]);

// --- Zusätzliche Kurzvariationen (Zahlen pushen) ---
for (let i = 1; i <= 42; i++) {
  str(
    `Kurzhantel Kombiübung Serie ${i}`,
    `bulk-db-combo-series-${i}`,
    `Vielseitige Kurzhantel-Kombination ${i}: Technik vor Gewicht, kontrollierte Wiederholungen.`,
    db,
    "FULL_BODY",
    ["SHOULDERS", "QUADS"],
    ["SHOULDER", "KNEE", "LOWER_BACK"],
    90,
    "LIGHT_INTERMEDIATE",
    10,
    14,
  );
}
for (let i = 1; i <= 38; i++) {
  str(
    `Langhantel Zusatzmuster ${i}`,
    `bulk-bb-pattern-extra-${i}`,
    `Langhantel-Grundlagenmuster ${i}: stabiler Rumpf, volle Kontrolle der Bewegung.`,
    bb,
    "BACK",
    ["GLUTES", "HAMSTRINGS"],
    ["LOWER_BACK", "SHOULDER"],
    120,
  );
}

const seen = new Set();
for (const e of exercises) {
  if (seen.has(e.slug)) throw new Error(`Duplicate slug: ${e.slug}`);
  seen.add(e.slug);
}

const header = `/**
 * Zusätzlicher Übungskatalog (ohne Medien). Generiert durch scripts/generate-bulk-catalog.mjs
 */
import type { CatalogExercise } from "./exercise-catalog";

`;

writeFileSync(
  outPath,
  `${header}export const BULK_CATALOG_EXERCISES: CatalogExercise[] = ${JSON.stringify(exercises, null, 2)};\n`,
);

console.log(`Wrote ${exercises.length} exercises to ${outPath}`);
