import { readFile } from "node:fs/promises";
import { createClient } from "@supabase/supabase-js";
if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY)
  throw new Error("Set server-side Supabase environment variables first.");
const db = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY,
  { auth: { persistSession: false, autoRefreshToken: false } },
);
const projects = JSON.parse(
  await readFile(new URL("../data/projects.json", import.meta.url), "utf8"),
);
for (const project of projects) {
  // Preserve every original field and URL. Defaults only supply new admin fields.
  const document = {
    ...project,
    buildingType:
      project.title.en.match(/\dBHK/)?.[0].replace("BHK", " BHK") || "Other",
    areaValue: project.builtUpArea,
    areaUnit: "sq ft",
    description: { en: "", te: "" },
    details: { en: "", te: "" },
    photoAlts: {},
  };
  const { error } = await db
    .from("managed_projects")
    .upsert(
      {
        slug: project.slug,
        status: "published",
        document,
        published_document: document,
      },
      { onConflict: "slug", ignoreDuplicates: true },
    );
  if (error)
    throw new Error(`Import failed for ${project.slug}: ${error.message}`);
}
console.log(
  `Import complete: ${projects.length} legacy URLs checked; existing database records were not overwritten.`,
);
