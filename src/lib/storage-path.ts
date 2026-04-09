import fs from "fs/promises";
import path from "path";

const ROOT = path.join(process.cwd(), "storage", "equipment");

export async function ensureEquipmentDir(userId: string) {
  const dir = path.join(ROOT, userId);
  await fs.mkdir(dir, { recursive: true });
  return dir;
}

export function equipmentPublicPath(userId: string, filename: string) {
  return path.join("equipment", userId, filename);
}

export function absoluteEquipmentPath(relative: string) {
  return path.join(process.cwd(), "storage", relative);
}
