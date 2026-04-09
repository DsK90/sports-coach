/**
 * Idempotent E2E user: verified email + completed onboarding.
 * Run before Playwright (see e2e/global-setup.ts).
 */
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const email = process.env.E2E_USER_EMAIL ?? "e2e@sports-coach.local";
const password = process.env.E2E_USER_PASSWORD ?? "E2E_Test_Pass_2025!";

async function main() {
  const passwordHash = await bcrypt.hash(password, 12);
  const user = await prisma.user.upsert({
    where: { email },
    create: {
      email,
      name: "E2E User",
      passwordHash,
      emailVerified: new Date(),
    },
    update: {
      passwordHash,
      emailVerified: new Date(),
    },
  });

  await prisma.userProfile.upsert({
    where: { userId: user.id },
    create: {
      userId: user.id,
      age: 30,
      heightCm: 175,
      weightKg: 75,
      trainingLevel: "INTERMEDIATE",
      primaryGoal: "GENERAL_FITNESS",
      trainingLocation: "GYM",
      availableMinutes: 45,
      sessionsPerWeek: 3,
      workoutSplitPreference: "FULL_BODY",
      intensityPreference: "MODERATE",
      onboardingCompleted: true,
    },
    update: {
      onboardingCompleted: true,
    },
  });

  console.log("[e2e-seed] ready:", email);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
