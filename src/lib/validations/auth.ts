import { z } from "zod";

export const registerSchema = z
  .object({
    email: z.string().email(),
    password: z.string().min(8, "Mindestens 8 Zeichen"),
    name: z.string().min(1).max(80).optional(),
    acceptLegal: z.string().optional(),
  })
  .refine((d) => d.acceptLegal === "on", {
    message: "Bitte bestätige die rechtlichen Hinweise und den Datenschutzüberblick.",
    path: ["acceptLegal"],
  });

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export const forgotPasswordSchema = z.object({
  email: z.string().email(),
});

export const resetPasswordSchema = z.object({
  token: z.string().min(10),
  password: z.string().min(8, "Mindestens 8 Zeichen"),
});
