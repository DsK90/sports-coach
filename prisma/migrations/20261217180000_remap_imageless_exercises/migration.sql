-- Remove 6 catalog exercises that have no illustration, WITHOUT losing user history.
-- Every reference (plans, sessions incl. sets, alternatives, preference scores, sets preferences)
-- is remapped to a similar exercise that has an image; only the 6 catalog rows themselves
-- (and their own ExerciseMedia) are deleted afterwards.
-- Idempotent: if a removed slug no longer exists, its step is a no-op.
-- Safety: a removed exercise is only remapped/deleted if its substitute exists in the DB.

CREATE TEMP TABLE "_remap" ("oldSlug" TEXT PRIMARY KEY, "newSlug" TEXT NOT NULL) ON COMMIT DROP;
INSERT INTO "_remap" VALUES
  ('thread-the-needle',            'bulk-t-spine-twist-standing'),
  ('frog-stretch-hip',             'ninety-ninety-hip-stretch'),
  ('bulk-bb-curl-narrow',          'bulk-bb-curl'),
  ('bulk-db-neutral-press-db',     'dumbbell-shoulder-press'),
  ('bulk-bw-pseudo-planche-lean',  'pike-push-up'),
  ('bulk-mach-calf-machine-stand', 'standing-calf-raise');

CREATE TEMP TABLE "_pairs" ON COMMIT DROP AS
SELECT o."id" AS old_id, n."id" AS new_id
FROM "_remap" r
JOIN "Exercise" o ON o."slug" = r."oldSlug"
JOIN "Exercise" n ON n."slug" = r."newSlug";

-- Plans and workout history (sets hang off WorkoutSessionExercise and are untouched)
UPDATE "WorkoutPlanExercise" t SET "exerciseId" = p.new_id FROM "_pairs" p WHERE t."exerciseId" = p.old_id;
UPDATE "WorkoutSessionExercise" t SET "exerciseId" = p.new_id FROM "_pairs" p WHERE t."exerciseId" = p.old_id;

-- Alternatives: remap both sides, drop self-references and duplicates
UPDATE "ExerciseAlternative" t SET "exerciseId" = p.new_id FROM "_pairs" p WHERE t."exerciseId" = p.old_id;
UPDATE "ExerciseAlternative" t SET "alternativeId" = p.new_id FROM "_pairs" p WHERE t."alternativeId" = p.old_id;
DELETE FROM "ExerciseAlternative" WHERE "exerciseId" = "alternativeId";
DELETE FROM "ExerciseAlternative" a USING "ExerciseAlternative" b
  WHERE a."exerciseId" = b."exerciseId" AND a."alternativeId" = b."alternativeId" AND a."id" > b."id";

-- Per-user preference score: keep the higher score if the user already has one for the substitute
UPDATE "ExercisePreferenceScore" t SET "score" = GREATEST(t."score", o."score")
  FROM "ExercisePreferenceScore" o JOIN "_pairs" p ON o."exerciseId" = p.old_id
  WHERE t."userId" = o."userId" AND t."exerciseId" = p.new_id;
DELETE FROM "ExercisePreferenceScore" o USING "ExercisePreferenceScore" t, "_pairs" p
  WHERE o."exerciseId" = p.old_id AND t."userId" = o."userId" AND t."exerciseId" = p.new_id;
UPDATE "ExercisePreferenceScore" t SET "exerciseId" = p.new_id FROM "_pairs" p WHERE t."exerciseId" = p.old_id;

-- Per-user sets preference: keep the user's existing preference for the substitute
DELETE FROM "UserExerciseSetsPreference" o USING "UserExerciseSetsPreference" t, "_pairs" p
  WHERE o."exerciseId" = p.old_id AND t."userId" = o."userId" AND t."exerciseId" = p.new_id;
UPDATE "UserExerciseSetsPreference" t SET "exerciseId" = p.new_id FROM "_pairs" p WHERE t."exerciseId" = p.old_id;

-- Finally delete only the 6 catalog rows (cascades to their own media rows only)
DELETE FROM "Exercise" e USING "_pairs" p WHERE e."id" = p.old_id;
