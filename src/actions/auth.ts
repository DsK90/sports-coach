"use server";

import bcrypt from "bcryptjs";
import { headers } from "next/headers";
import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import { sendPasswordResetEmail, sendVerificationEmail } from "@/lib/mail";
import { checkAuthRateLimit } from "@/lib/rate-limit";
import { hashToken, randomToken } from "@/lib/tokens";
import {
  forgotPasswordSchema,
  registerSchema,
  resetPasswordSchema,
} from "@/lib/validations/auth";

async function clientKey() {
  const h = await headers();
  const forwarded = h.get("x-forwarded-for")?.split(",")[0]?.trim();
  const real = h.get("x-real-ip");
  return forwarded ?? real ?? "unknown";
}

export async function registerAction(
  _prev: unknown,
  formData: FormData,
): Promise<{ ok?: true; error?: string }> {
  const parsed = registerSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
    name: formData.get("name") || undefined,
    acceptLegal: formData.get("acceptLegal")?.toString(),
  });
  if (!parsed.success) {
    const flat = parsed.error.flatten();
    const parts = [
      ...flat.formErrors,
      ...Object.values(flat.fieldErrors).flat(),
    ].filter(Boolean);
    return { error: parts.length ? parts.join(" ") : "Eingabe ungültig." };
  }
  const rl = await checkAuthRateLimit("register", await clientKey());
  if (!rl.ok) return { error: "Zu viele Versuche. Bitte später erneut." };

  const { email, password, name } = parsed.data;
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return { error: "Diese E-Mail ist bereits registriert." };
  }
  const passwordHash = await bcrypt.hash(password, 12);
  const user = await prisma.user.create({
    data: {
      email,
      name: name ?? null,
      passwordHash,
    },
  });
  const token = randomToken(24);
  const expires = new Date(Date.now() + 24 * 60 * 60 * 1000);
  await prisma.verificationToken.create({
    data: {
      identifier: email,
      token,
      expires,
    },
  });
  const base = process.env.AUTH_URL ?? process.env.NEXTAUTH_URL ?? "http://localhost:3087";
  const verifyUrl = `${base.replace(/\/$/, "")}/verify-email?token=${encodeURIComponent(token)}`;
  await sendVerificationEmail(email, verifyUrl);
  if (process.env.NODE_ENV === "development") {
    console.info("[dev] Verify link:", verifyUrl);
  }
  void user.id;
  return { ok: true };
}

export async function verifyEmailTokenAction(
  token: string,
): Promise<{ ok?: true; error?: string }> {
  const row = await prisma.verificationToken.findUnique({ where: { token } });
  if (!row || row.expires < new Date()) {
    return { error: "Ungültiger oder abgelaufener Link." };
  }
  await prisma.user.update({
    where: { email: row.identifier },
    data: { emailVerified: new Date() },
  });
  await prisma.verificationToken.delete({ where: { token } });
  await prisma.session.deleteMany({
    where: { user: { email: row.identifier } },
  });
  return { ok: true };
}

export async function resendVerificationEmailAction(
  _prev: unknown,
  _formData: FormData,
): Promise<{ ok?: true; error?: string }> {
  const session = await auth();
  const email = session?.user?.email;
  if (!email) return { error: "Nicht angemeldet." };
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return { error: "Benutzer nicht gefunden." };
  if (user.emailVerified) return { error: "E-Mail ist bereits bestätigt." };
  const rl = await checkAuthRateLimit("resendVerify", await clientKey());
  if (!rl.ok) return { error: "Zu viele Versuche. Bitte später erneut." };

  await prisma.verificationToken.deleteMany({ where: { identifier: email } });
  const token = randomToken(24);
  const expires = new Date(Date.now() + 24 * 60 * 60 * 1000);
  await prisma.verificationToken.create({
    data: { identifier: email, token, expires },
  });
  const base = process.env.AUTH_URL ?? process.env.NEXTAUTH_URL ?? "http://localhost:3087";
  const verifyUrl = `${base.replace(/\/$/, "")}/verify-email?token=${encodeURIComponent(token)}`;
  await sendVerificationEmail(email, verifyUrl);
  if (process.env.NODE_ENV === "development") {
    console.info("[dev] Resend verify link:", verifyUrl);
  }
  return { ok: true };
}

export async function forgotPasswordAction(
  _prev: unknown,
  formData: FormData,
): Promise<{ ok?: true; error?: string }> {
  const parsed = forgotPasswordSchema.safeParse({
    email: formData.get("email"),
  });
  if (!parsed.success) return { error: "Ungültige E-Mail." };
  const rl = await checkAuthRateLimit("forgot", await clientKey());
  if (!rl.ok) return { error: "Zu viele Versuche." };

  const email = parsed.data.email;
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    return { ok: true };
  }
  const raw = randomToken(32);
  const tokenHash = hashToken(raw);
  const expires = new Date(Date.now() + 60 * 60 * 1000);
  await prisma.passwordResetToken.deleteMany({ where: { email } });
  await prisma.passwordResetToken.create({
    data: { email, tokenHash, expires },
  });
  const base = process.env.AUTH_URL ?? process.env.NEXTAUTH_URL ?? "http://localhost:3087";
  const resetUrl = `${base.replace(/\/$/, "")}/reset-password?token=${encodeURIComponent(raw)}`;
  await sendPasswordResetEmail(email, resetUrl);
  if (process.env.NODE_ENV === "development") {
    console.info("[dev] Reset link:", resetUrl);
  }
  return { ok: true };
}

export async function resetPasswordAction(
  _prev: unknown,
  formData: FormData,
): Promise<{ ok?: true; error?: string }> {
  const parsed = resetPasswordSchema.safeParse({
    token: formData.get("token"),
    password: formData.get("password"),
  });
  if (!parsed.success) {
    return { error: parsed.error.flatten().formErrors.join(", ") };
  }
  const { token, password } = parsed.data;
  const tokenHash = hashToken(token);
  const row = await prisma.passwordResetToken.findFirst({
    where: { tokenHash, expires: { gt: new Date() } },
  });
  if (!row) return { error: "Ungültiger oder abgelaufener Link." };
  const passwordHash = await bcrypt.hash(password, 12);
  await prisma.user.update({
    where: { email: row.email },
    data: { passwordHash },
  });
  await prisma.passwordResetToken.deleteMany({ where: { email: row.email } });
  await prisma.session.deleteMany({
    where: { user: { email: row.email } },
  });
  return { ok: true };
}
