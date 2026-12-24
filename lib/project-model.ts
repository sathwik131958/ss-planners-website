import { z } from "zod";

export type Localized = { en: string; te: string };
export type Project = z.infer<typeof projectSchema>;
export type ProjectRecord = {
  id: string;
  slug: string;
  status: "draft" | "published" | "unpublished" | "archived" | "removed";
  document: Project;
  published_document: Project | null;
  revision: number;
  updated_at: string;
};
const text = (max = 4000) => z.string().trim().max(max);
const localized = z.object({ en: text(), te: text() });
const date = z
  .string()
  .refine(
    (v) =>
      !v ||
      (/^\d{4}-\d{2}-\d{2}$/.test(v) &&
        Number.isFinite(Date.parse(v)) &&
        new Date(v).toISOString().slice(0, 10) === v),
    "Use a real date (YYYY-MM-DD).",
  );
const photo = z
  .string()
  .max(200)
  .regex(
    /^(?:[\w-]+\.(?:jpg|jpeg|png|webp)|\/api\/project-images\/[0-9a-f-]{36})$/,
    "Use an uploaded image or an existing image filename.",
  );
export const projectSchema = z
  .object({
    slug: z
      .string()
      .min(1)
      .max(100)
      .regex(
        /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
        "Use lowercase words separated by hyphens.",
      ),
    title: localized.refine(
      (v) => v.en.length > 0 || v.te.length > 0,
      "Enter a project title.",
    ),
    location: localized,
    areaId: text(100),
    buildingType: text(100).default(""),
    budget: z.number().finite().min(0).max(1e12),
    builtUpArea: z.number().finite().min(0).max(1e8),
    areaValue: z.number().finite().min(0).max(1e8).optional(),
    areaUnit: z.enum(["sq ft", "sq m"]).default("sq ft"),
    floors: text(50),
    package: text(100),
    plannedMonths: z.number().finite().min(0).max(1200),
    actualMonths: z.number().finite().min(0).max(1200),
    startDate: date.optional(),
    completionDate: date.optional(),
    description: localized.optional(),
    details: localized.optional(),
    delayReason: localized.nullable(),
    stages: z
      .array(
        z.object({
          name: localized.refine((v) => !!v.en, "Enter a stage name."),
          date: date.refine(Boolean, "Enter a stage date."),
          photos: z.array(photo).max(20),
        }),
      )
      .max(30),
    cover: photo.optional(),
    gallery: z.array(photo).max(5).default([]),
    photoAlts: z.record(z.string(), localized).optional(),
    video: z
      .string()
      .max(500)
      .refine(
        (v) =>
          !v ||
          /^\/videos\/[\w-]+\.mp4$/.test(v) ||
          /^https:\/\/(?:www\.)?(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)[\w-]{11}|youtu\.be\/[\w-]{11})(?:[?&][\w=&-]*)?$/.test(
            v,
          ),
        "Use a YouTube HTTPS URL or an existing /videos/name.mp4 path.",
      )
      .nullable(),
    testimonial: z
      .object({ name: localized, location: localized, quote: localized })
      .nullable(),
    isSample: z.boolean(),
  })
  .superRefine((p, ctx) => {
    if (p.startDate && p.completionDate && p.completionDate < p.startDate)
      ctx.addIssue({
        code: "custom",
        path: ["completionDate"],
        message: "Completion must be on or after the start date.",
      });
  });

export function validateProject(input: unknown, publish = false): Project {
  const parsed = projectSchema.parse(input);
  parsed.areaId =
    parsed.location.en
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 100)
      .replace(/-$/g, "") || parsed.slug;
  if (parsed.areaValue !== undefined)
    parsed.builtUpArea =
      parsed.areaUnit === "sq m"
        ? parsed.areaValue * 10.7639104167
        : parsed.areaValue;
  const errors: z.core.$ZodIssue[] = [];
  const require = (ok: boolean, field: string, message: string) => {
    if (!ok) errors.push({ code: "custom", path: [field], message });
  };
  if (publish) {
    require(!!parsed.title.en, "title", "Add an English project title before publishing.");
    require(!!parsed.cover, "cover", "Upload a cover image before publishing.");
    require(!!parsed.location.en, "location", "Enter the project location.");
    require(!!parsed.buildingType, "buildingType", "Enter the building type.");
    require(!!parsed.floors, "floors", "Enter the number of floors.");
    for (const key of [
      "budget",
      "builtUpArea",
      "plannedMonths",
      "actualMonths",
    ] as const)
      require(parsed[key] >
        0, key, "Enter a value greater than zero before publishing.");
    require(parsed.actualMonths <= parsed.plannedMonths ||
      !!parsed.delayReason
        ?.en, "delayReason", "Explain the delay when actual duration exceeds planned duration.");
    require(!!parsed.description
      ?.en, "description", "Enter a project description before publishing.");
    if (parsed.testimonial)
      for (const key of ["name", "location", "quote"] as const)
        require(!!parsed.testimonial[key]
          .en, "testimonial", "Complete all testimonial fields or remove the testimonial.");
    for (const ref of projectImages(parsed as Project).filter((r) =>
      r.startsWith("/api/"),
    ))
      require(!!parsed.photoAlts?.[ref]
        ?.en, "photoAlts", "Add English alt text for every uploaded image.");
  }
  if (errors.length) throw new z.ZodError(errors);
  // Public presentation and filters consistently use square feet.
  return parsed as Project;
}
export function projectImages(p: Project): string[] {
  return [
    ...new Set([
      ...(p.cover ? [p.cover] : []),
      ...(p.gallery ?? []),
      ...p.stages.flatMap((s) => s.photos),
    ]),
  ];
}
export function blankProject(): Project {
  return {
    slug: "",
    title: { en: "", te: "" },
    location: { en: "", te: "" },
    areaId: "",
    buildingType: "2 BHK",
    budget: 0,
    builtUpArea: 0,
    areaValue: 0,
    areaUnit: "sq ft",
    floors: "G",
    package: "",
    plannedMonths: 0,
    actualMonths: 0,
    startDate: "",
    completionDate: "",
    description: { en: "", te: "" },
    details: { en: "", te: "" },
    delayReason: null,
    stages: [],
    gallery: [],
    video: null,
    testimonial: null,
    isSample: false,
    photoAlts: {},
  };
}
