export function aiEnabled() {
  return process.env.AI_ENABLED === "true";
}

export function aiTextProvider() {
  return process.env.AI_TEXT_PROVIDER ?? "openai";
}

export function aiVisionProvider() {
  return process.env.AI_VISION_PROVIDER ?? "openai";
}

export function aiModelText() {
  return process.env.AI_MODEL_TEXT ?? "gpt-4o-mini";
}

export function aiModelVision() {
  return process.env.AI_MODEL_VISION ?? "gpt-4o-mini";
}
