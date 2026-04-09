-- CreateEnum
CREATE TYPE "PlanSegment" AS ENUM ('WARMUP', 'MAIN', 'COOLDOWN');

-- AlterTable
ALTER TABLE "WorkoutPlanExercise" ADD COLUMN     "planSegment" "PlanSegment";
