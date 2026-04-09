import { execSync } from "node:child_process";
import { loadEnvConfig } from "@next/env";

export default async function globalSetup() {
  const projectDir = process.cwd();
  loadEnvConfig(projectDir);
  if (!process.env.DATABASE_URL) {
    console.warn("[e2e] DATABASE_URL missing — skip e2e seed");
    return;
  }
  execSync("npx tsx scripts/e2e-seed.ts", {
    stdio: "inherit",
    env: { ...process.env },
    cwd: projectDir,
  });
}
