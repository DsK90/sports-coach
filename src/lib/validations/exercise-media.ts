import { z } from "zod";

const mediaOriginSchema = z.enum([
  "STOCK_OR_EXTERNAL",
  "AI_GENERATED",
  "OWN_OR_LICENSE_FREE",
]);

/** Server-seitig beim Anlegen von Katalog-Medien (Admin/Seed/Import). UNCLEAR gehört nicht hierher. */
export const exerciseMediaCreateSchema = z
  .object({
    kind: z.enum(["IMAGE", "GIF", "VIDEO_LINK"]),
    url: z.string().url().min(1),
    alt: z.string().optional(),
    sortOrder: z.number().int().default(0),
    license: z.enum(["CLEARED_ATTRIBUTION_REQUIRED", "CLEARED_NO_ATTRIBUTION_NEEDED"]),
    origin: mediaOriginSchema.default("STOCK_OR_EXTERNAL"),
    provenanceRecordedAt: z.coerce.date().optional(),
    internalProvenanceNote: z.string().max(8000).optional(),
    attributionText: z.string().optional(),
    attributionAuthor: z.string().max(2000).optional(),
    attributionSource: z.string().max(500).optional(),
    attributionLicenseType: z.string().max(500).optional(),
    attributionUsageHint: z.string().max(4000).optional(),
    attributionOriginalUrl: z.string().url().optional().or(z.literal("")),
    attributionUrl: z.string().url().optional().or(z.literal("")),
  })
  .superRefine((data, ctx) => {
    if (data.license === "CLEARED_ATTRIBUTION_REQUIRED" && !data.attributionText?.trim()) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Attribution ist Pflicht: attributionText speichern.",
        path: ["attributionText"],
      });
    }
    if (
      data.license === "CLEARED_NO_ATTRIBUTION_NEEDED" &&
      data.origin === "AI_GENERATED" &&
      !data.attributionText?.trim() &&
      !data.attributionSource?.trim()
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message:
          "KI-Medien: attributionSource oder attributionText setzen (Nachvollziehbarkeit / Tool-Hinweis).",
        path: ["origin"],
      });
    }
  });
