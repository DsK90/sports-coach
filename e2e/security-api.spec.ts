import { test, expect } from "@playwright/test";

test.describe("API security / reliability", () => {
  test("health endpoint is public and returns ok", async ({ request }) => {
    const res = await request.get("/api/health");
    expect(res.status()).toBe(200);
    const body = (await res.json()) as { ok?: boolean; db?: boolean };
    expect(body.ok).toBe(true);
    expect(typeof body.db).toBe("boolean");
  });

  test("workout export requires session", async ({ request }) => {
    const res = await request.get("/api/export/workouts");
    expect(res.status()).toBe(401);
  });
});
