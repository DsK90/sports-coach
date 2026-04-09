-- CreateEnum
CREATE TYPE "MediaOrigin" AS ENUM ('STOCK_OR_EXTERNAL', 'AI_GENERATED', 'OWN_OR_LICENSE_FREE');

-- AlterTable
ALTER TABLE "ExerciseMedia" ADD COLUMN     "origin" "MediaOrigin" NOT NULL DEFAULT 'STOCK_OR_EXTERNAL',
ADD COLUMN     "provenanceRecordedAt" TIMESTAMP(3),
ADD COLUMN     "internalProvenanceNote" TEXT;
