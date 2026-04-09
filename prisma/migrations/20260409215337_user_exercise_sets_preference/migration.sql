-- CreateTable
CREATE TABLE "UserExerciseSetsPreference" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "exerciseId" TEXT NOT NULL,
    "preferredSets" INTEGER NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "UserExerciseSetsPreference_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "UserExerciseSetsPreference_userId_idx" ON "UserExerciseSetsPreference"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "UserExerciseSetsPreference_userId_exerciseId_key" ON "UserExerciseSetsPreference"("userId", "exerciseId");

-- AddForeignKey
ALTER TABLE "UserExerciseSetsPreference" ADD CONSTRAINT "UserExerciseSetsPreference_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserExerciseSetsPreference" ADD CONSTRAINT "UserExerciseSetsPreference_exerciseId_fkey" FOREIGN KEY ("exerciseId") REFERENCES "Exercise"("id") ON DELETE CASCADE ON UPDATE CASCADE;
