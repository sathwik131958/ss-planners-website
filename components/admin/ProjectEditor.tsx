"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  blankProject,
  type Localized,
  type Project,
  type ProjectRecord,
} from "@/lib/project-model";
import { ImageWithFallback } from "@/components/ImageWithFallback";
import { estimateRange, formatAmount, formatRate, PACKAGE_RATE_MAX, PACKAGE_RATE_MIN } from "@/lib/estimate";

type Errors = { field: string; message: string }[];
function Input({
  label,
  value,
  onChange,
  type = "text",
  optional = false,
}: {
  label: string;
  value: string | number;
  onChange: (v: string) => void;
  type?: string;
  optional?: boolean;
}) {
  return (
    <label className="block font-semibold">
      {label}
      {optional && (
        <span className="font-normal text-content-muted"> (optional)</span>
      )}
      <input
        className="field"
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        maxLength={4000}
        {...(type === "number" ? { min: 0, step: "any" } : {})}
      />
    </label>
  );
}
function Translation({
  label,
  value,
  onChange,
  language,
  multiline = false,
  optional = false,
}: {
  label: string;
  value: Localized;
  onChange: (v: Localized) => void;
  language: "en" | "te";
  multiline?: boolean;
  optional?: boolean;
}) {
  const props = {
    className: "field",
    lang: language,
    value: value[language],
    maxLength: 4000,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      onChange({ ...value, [language]: e.target.value }),
  };
  return (
    <label className="block font-semibold">
      {label} · {language === "en" ? "English" : "తెలుగు"}
      {optional && (
        <span className="font-normal text-content-muted"> (optional)</span>
      )}
      {multiline ? <textarea {...props} rows={4} /> : <input {...props} />}
    </label>
  );
}
function Photo({ refValue, alt }: { refValue?: string; alt: string }) {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-surface-soft">
      {refValue ? (
        <ImageWithFallback
          key={refValue}
          src={refValue}
          alt={alt}
          sizes="(min-width:768px) 40vw,100vw"
          fallback={
            <span className="absolute inset-0 grid place-items-center p-3 text-content-muted">
              Image placeholder
            </span>
          }
        />
      ) : (
        <span className="absolute inset-0 grid place-items-center p-3 text-content-muted">
          Image placeholder
        </span>
      )}
    </div>
  );
}
function Upload({
  ensureProject,
  defaultAlt,
  onUpload,
  onBusy,
}: {
  ensureProject: () => Promise<ProjectRecord>;
  defaultAlt: Localized;
  onUpload: (ref: string, alt: Localized, base: ProjectRecord) => Promise<void>;
  onBusy: (v: boolean) => void;
}) {
  const [busy, setBusy] = useState(false),
    [error, setError] = useState("");
  async function upload(file?: File) {
    if (!file) return;
    setBusy(true);
    onBusy(true);
    setError("");
    try {
      const alt = { en: defaultAlt.en.trim(), te: defaultAlt.te.trim() };
      if (!alt.en && !alt.te) throw new Error("Enter a project or stage name before choosing an image.");
      const project = await ensureProject();
      const response = await fetch(`/api/admin/uploads/?project=${project.id}`, {
        method: "POST",
        headers: {
          "Content-Type": file.type,
          "x-alt-en": encodeURIComponent(alt.en),
          "x-alt-te": encodeURIComponent(alt.te),
        },
        body: file,
      });
      const body = await response.json();
      if (!response.ok) throw new Error(body.message || "Image upload failed.");
      await onUpload(body.ref, body.alt, project);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Image upload failed.");
    } finally {
      setBusy(false);
      onBusy(false);
    }
  }
  return (
    <div className="space-y-3 rounded-lg border border-stroke p-3">
      <p className="text-sm text-content-muted">Optional image · JPEG, PNG or WebP, up to 5 MB and 16 megapixels. Selecting a file uploads it immediately.</p>
      <label className="block font-semibold">
        Choose image
        <input
          type="file"
          className="field py-2"
          accept="image/jpeg,image/png,image/webp"
          disabled={busy}
          onChange={(e) => { void upload(e.target.files?.[0]); e.target.value = ""; }}
        />
      </label>
      {busy && <p role="status" className="text-sm text-content-muted">Uploading image…</p>}
      {error && (
        <p role="alert" className="text-link">
          {error}
        </p>
      )}
    </div>
  );
}

function CoverUpload({
  cover,
  title,
  ensureProject,
  onUpload,
  onBusy,
}: {
  cover?: string;
  title: Localized;
  ensureProject: () => Promise<ProjectRecord>;
  onUpload: (ref: string, alt: Localized, base: ProjectRecord) => Promise<void>;
  onBusy: (v: boolean) => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function upload(file?: File) {
    if (!file) return;
    setBusy(true);
    onBusy(true);
    setError("");
    try {
      const project = await ensureProject();
      const alt = { en: title.en.trim(), te: title.te.trim() };
      if (!alt.en && !alt.te) throw new Error("Enter a project title before uploading the cover image.");
      const response = await fetch(`/api/admin/uploads/?project=${project.id}`, {
        method: "POST",
        headers: {
          "Content-Type": file.type,
          "x-alt-en": encodeURIComponent(alt.en),
          "x-alt-te": encodeURIComponent(alt.te),
        },
        body: file,
      });
      const body = await response.json();
      if (!response.ok) throw new Error(body.message || "Cover image upload failed.");
      await onUpload(body.ref, body.alt, project);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Cover image upload failed.");
    } finally {
      setBusy(false);
      onBusy(false);
      if (input.current) input.current.value = "";
    }
  }
  return <div className="space-y-3">
    <div className="relative">
      <Photo refValue={cover} alt={title.en || "Project cover"} />
      <button type="button" disabled={busy} className="btn btn-primary absolute bottom-3 left-3 right-3 justify-center sm:left-auto sm:right-3" onClick={() => input.current?.click()}>
        {busy ? "Uploading cover…" : cover ? "Replace cover image" : "Upload cover image"}
      </button>
    </div>
    <input ref={input} type="file" className="sr-only" accept="image/jpeg,image/png,image/webp" aria-label="Choose cover image" onChange={(event) => void upload(event.target.files?.[0])} />
    <p className="text-sm text-content-muted">JPEG, PNG or WebP, up to 5 MB and 16 megapixels. The project title is used as the image description; you can edit it below.</p>
    {error && <p role="alert" className="text-sm font-semibold text-link">{error}</p>}
  </div>;
}

export function ProjectEditor({ initial }: { initial?: ProjectRecord }) {
  const router = useRouter();
  const [project, setProject] = useState<Project>(
      initial?.document ?? blankProject(),
    ),
    [record, setRecord] = useState(initial),
    [language, setLanguage] = useState<"en" | "te">("en"),
    [dirty, setDirty] = useState(false),
    [busy, setBusy] = useState(false),
    [uploading, setUploading] = useState(false),
    [errors, setErrors] = useState<Errors>([]),
    [message, setMessage] = useState("");
  const [budgetEdited, setBudgetEdited] = useState(
    !!initial && initial.document.budget !== initial.document.builtUpArea * PACKAGE_RATE_MIN,
  );
  const empty = { en: "", te: "" };
  const otherImageCount = (project.gallery?.length ?? 0) + project.stages.reduce((count, stage) => count + stage.photos.length, 0);
  useEffect(() => {
    if (!dirty) return;
    const prevent = (e: BeforeUnloadEvent) => {
      e.preventDefault();
    };
    window.addEventListener("beforeunload", prevent);
    return () => window.removeEventListener("beforeunload", prevent);
  }, [dirty]);
  function update(patch: Partial<Project>) {
    setProject((p) => ({ ...p, ...patch }));
    setDirty(true);
    setMessage("");
  }
  const translated = (
    key: "title" | "location" | "description" | "details",
    label: string,
    multiline = false,
    optional = false,
  ) => (
    <Translation
      key={key}
      label={label}
      value={project[key] ?? empty}
      language={language}
      multiline={multiline}
      optional={optional}
      onChange={(v) => update({ [key]: v })}
    />
  );
  function stage(index: number, patch: Partial<Project["stages"][number]>) {
    update({
      stages: project.stages.map((s, i) =>
        i === index ? { ...s, ...patch } : s,
      ),
    });
  }
  async function ensureProject(): Promise<ProjectRecord> {
    if (record) return record;
    if (!project.title.en.trim() && !project.title.te.trim())
      throw new Error("Enter a project title before uploading the cover image.");
    const response = await fetch("/api/admin/projects/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(project),
    });
    const body = await response.json();
    if (!response.ok) throw new Error(body.message || "Could not save the project draft.");
    setRecord(body);
    return body;
  }
  async function coverUploaded(ref: string, alt: Localized, base: ProjectRecord) {
    const document = {
      ...(record ? project : base.document),
      slug: base.slug,
      cover: ref,
      photoAlts: { ...(record ? project.photoAlts : base.document.photoAlts), [ref]: alt },
    };
    const response = await fetch(`/api/admin/projects/${base.id}/`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "save", revision: base.revision, document }),
    });
    const body = await response.json();
    if (!response.ok) {
      setRecord(base);
      setProject(document);
      setDirty(true);
      throw new Error(`${body.message || "Could not save the cover image."} Try uploading it again before Save.`);
    }
    setRecord(body);
    setProject(body.document);
    setDirty(false);
    setMessage("Cover image uploaded and saved in the project draft.");
    if (!record) router.replace(`/admin/projects/${body.id}/`, { scroll: false });
  }
  async function otherImageUploaded(ref: string, alt: Localized, base: ProjectRecord, stageIndex?: number) {
    const source = record ? project : base.document;
    const document = {
      ...source,
      slug: base.slug,
      gallery: stageIndex === undefined ? [...(source.gallery ?? []), ref] : (source.gallery ?? []),
      stages: stageIndex === undefined ? source.stages : source.stages.map((stage, index) => index === stageIndex ? { ...stage, photos: [...stage.photos, ref] } : stage),
      photoAlts: { ...source.photoAlts, [ref]: alt },
    };
    const response = await fetch(`/api/admin/projects/${base.id}/`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "save", revision: base.revision, document }),
    });
    const body = await response.json();
    if (!response.ok) {
      setRecord(base);
      setProject(document);
      setDirty(true);
      throw new Error(`${body.message || "Could not save the image."} Try uploading it again before Save.`);
    }
    setRecord(body);
    setProject(body.document);
    setDirty(false);
    setMessage("Image uploaded and saved in the project draft.");
    if (!record) router.replace(`/admin/projects/${body.id}/`, { scroll: false });
  }
  async function save(action = "save") {
    if (
      action !== "save" && action !== "publish" &&
      !window.confirm(
        action === "archive"
            ? "Archive this project and remove it from the public website? You can edit and publish it again later."
            : "Unpublish this project? It will no longer be visible to visitors.",
      )
    )
      return;
    setBusy(true);
    setErrors([]);
    setMessage("");
    try {
      const r = await fetch(
        record ? `/api/admin/projects/${record.id}/` : "/api/admin/projects/",
        {
          method: record ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(
            record
              ? { action, revision: record.revision, document: project }
              : project,
          ),
        },
      );
      let body = await r.json();
      if (!r.ok) {
        setErrors(body.errors ?? []);
        setMessage(body.message);
        document.getElementById("project-feedback")?.focus();
        return;
      }
      if (!record && action === "publish") {
        setRecord(body);
        const publishResponse = await fetch(`/api/admin/projects/${body.id}/`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "publish",
            revision: body.revision,
            document: body.document,
          }),
        });
        const publishBody = await publishResponse.json();
        if (!publishResponse.ok) {
          setErrors(publishBody.errors ?? []);
          setMessage(`Draft saved. ${publishBody.message}`);
          document.getElementById("project-feedback")?.focus();
          return;
        }
        body = publishBody;
      }
      setRecord(body);
      if (action === "save" || action === "publish") {
        setDirty(false);
      }
      if (!record) router.replace(`/admin/projects/${body.id}/`, { scroll: false });
      setMessage(
        action === "save"
          ? "Draft saved. The live version is unchanged."
          : action === "publish"
            ? body.document.title.te && body.document.description?.te
              ? "Project published. Visitors can now view it in Projects."
              : "Project published in Projects. English text appears on the Telugu page until automatic translation is configured."
            : action === "archive"
              ? "Project archived."
              : "Project unpublished.",
      );
      router.refresh();
    } catch {
      setMessage("Could not connect. Your edits are still here; please retry.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <form
      className="space-y-6 pb-32"
      onSubmit={(e) => {
        e.preventDefault();
        void save("publish");
      }}
    >
      <div className="card flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-bold">Status: {record?.status ?? "new draft"}</p>
          <p role="status" className="text-sm text-content-muted">
            {dirty
              ? "Unsaved changes"
              : record
                ? `Saved · revision ${record.revision}`
                : "Not saved yet"}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            aria-pressed={language === "en"}
            onClick={() => setLanguage("en")}
            className="btn btn-secondary"
          >
            English fields
          </button>
          <button
            type="button"
            aria-pressed={language === "te"}
            onClick={() => setLanguage("te")}
            className="btn btn-secondary"
            lang="te"
          >
            తెలుగు ఫీల్డులు
          </button>
        </div>
      </div>
      <nav aria-label="Project editor sections" className="card flex gap-2 overflow-x-auto">
        {[
          ["project-basics", "Basics"],
          ["project-schedule", "Schedule"],
          ["project-media", "Cover"],
          ["project-stages", "Stages"],
          ["project-testimonial", "Customer Review"],
        ].map(([id, label]) => (
          <a key={id} href={`#${id}`} className="btn btn-secondary shrink-0">
            {label}
          </a>
        ))}
      </nav>
      <p className="text-content-muted">
        Enter content in English or Telugu; the other language is generated when translation is configured.
        Complete required project details before saving. Save publishes the project to Admin Projects and the website Projects page. A cover image is required; other images,
        exact dates and customer review are optional.
      </p>
      <div
        id="project-feedback"
        tabIndex={-1}
        role={errors.length ? "alert" : "status"}
        className={message ? "card border-accent" : ""}
      >
        {message}
        {errors.length > 0 && (
          <ul className="mt-2 list-disc pl-5">
            {errors.map((e, i) => (
              <li key={i}>
                <strong>{e.field}</strong>: {e.message}
              </li>
            ))}
          </ul>
        )}
      </div>
      <fieldset
        disabled={busy || uploading}
        className="space-y-6 disabled:opacity-70"
      >
        <section className="card scroll-mt-24 space-y-5" aria-labelledby="project-basics">
          <h2 id="project-basics" className="text-2xl font-bold">
            1. Project basics
          </h2>
          <div className="grid gap-5 md:grid-cols-2">
            {translated("title", "Project title")}
            {translated("location", "Location")}
            <label className="font-semibold">
              Building type
              <select
                className="field"
                value={project.buildingType ?? ""}
                onChange={(e) => update({ buildingType: e.target.value })}
              >
                {Array.from({ length: 10 }, (_, index) => `${index + 1} BHK`).map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
                {!/^(?:[1-9]|10) BHK$/.test(project.buildingType ?? "") && (
                  <option value={project.buildingType}>{project.buildingType}</option>
                )}
              </select>
            </label>
            <label className="block font-semibold">
              Number of floors
              <select
                className="field"
                value={project.floors}
                onChange={(event) => update({ floors: event.target.value })}
              >
                {["G", ...Array.from({ length: 10 }, (_, index) => `G+${index + 1}`)].map((floors) => (
                  <option key={floors} value={floors}>{floors}</option>
                ))}
                {!/^(?:G|G\+(?:[1-9]|10))$/.test(project.floors) && (
                  <option value={project.floors}>{project.floors}</option>
                )}
              </select>
            </label>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <Input
              label="Total construction cost (₹)"
              value={project.budget || ""}
              type="number"
              onChange={(v) => { setBudgetEdited(true); update({ budget: Number(v) }); }}
            />
            <Input
              label="Built-up area (sq ft)"
              value={project.builtUpArea || ""}
              type="number"
              onChange={(v) => {
                const area = Number(v);
                update({
                  areaValue: area,
                  areaUnit: "sq ft",
                  builtUpArea: area,
                  ...(!budgetEdited ? { budget: area ? estimateRange(area).low : 0 } : {}),
                });
              }}
            />
          </div>
          <p className="text-sm text-content-muted">
            Package rate: {formatRate(PACKAGE_RATE_MIN)}–{formatRate(PACKAGE_RATE_MAX)} per sq ft.
            {project.builtUpArea > 0 && ` Calculated range: ${formatAmount(estimateRange(project.builtUpArea).low)}–${formatAmount(estimateRange(project.builtUpArea).high)}.`}
            {budgetEdited && " The total cost above has been adjusted manually."}
          </p>
          {budgetEdited && <button type="button" className="btn btn-secondary" onClick={() => { setBudgetEdited(false); update({ budget: project.builtUpArea ? estimateRange(project.builtUpArea).low : 0 }); }}>Use calculated starting cost</button>}
          {translated("description", "Project description", true)}
          {translated("details", "Relevant construction details", true, true)}
        </section>
        <section className="card scroll-mt-24 space-y-5" aria-labelledby="project-schedule">
          <h2 id="project-schedule" className="text-2xl font-bold">
            2. Schedule
          </h2>
          <div className="grid gap-5 sm:grid-cols-2">
            <Input
              label="Planned duration (months)"
              type="number"
              value={project.plannedMonths || ""}
              onChange={(v) => update({ plannedMonths: Number(v) })}
            />
            <Input
              label="Actual duration (months)"
              type="number"
              value={project.actualMonths || ""}
              onChange={(v) => update({ actualMonths: Number(v) })}
            />
            <Input
              label="Start date"
              optional
              type="date"
              value={project.startDate ?? ""}
              onChange={(startDate) => update({ startDate })}
            />
            <Input
              label="Completion date"
              optional
              type="date"
              value={project.completionDate ?? ""}
              onChange={(completionDate) => update({ completionDate })}
            />
          </div>
          <Translation
            label="Delay reason (required if delayed)"
            value={project.delayReason ?? empty}
            language={language}
            multiline
            onChange={(delayReason) =>
              update({
                delayReason:
                  delayReason.en || delayReason.te ? delayReason : null,
              })
            }
          />
        </section>
        <section className="card scroll-mt-24 space-y-5" aria-labelledby="project-media">
          <h2 id="project-media" className="text-2xl font-bold">
            3. Cover image (required to publish)
          </h2>
          <div className="grid gap-5 md:grid-cols-2">
            <CoverUpload
              cover={project.cover}
              title={project.title}
              ensureProject={ensureProject}
              onUpload={coverUploaded}
              onBusy={setUploading}
            />
            <aside className="rounded-lg border border-stroke p-4" aria-label="Other project images">
              <h3 className="font-bold">Other project images (optional)</h3>
              <p className="mt-2 text-sm text-content-muted">Add up to five images here or in optional stages below. {otherImageCount} of 5 used.</p>
              <div className="mt-4 grid grid-cols-1 gap-3 min-[375px]:grid-cols-2">
                {(project.gallery ?? []).map((ref) => <div key={ref} className="space-y-2"><Photo refValue={ref.startsWith("/api/") ? ref : `/images/projects/${project.slug}/${ref}`} alt={project.photoAlts?.[ref]?.en || "Project image"} /><button type="button" className="btn btn-secondary w-full" onClick={() => update({ gallery: project.gallery.filter((image) => image !== ref) })}>Remove image</button></div>)}
              </div>
              {otherImageCount < 5 && <div className="mt-4"><Upload ensureProject={ensureProject} defaultAlt={project.title} onBusy={setUploading} onUpload={(ref, alt, base) => otherImageUploaded(ref, alt, base)} /></div>}
              <a href="#project-stages" className="btn btn-secondary mt-4">Go to optional stages</a>
            </aside>
          </div>
          {project.cover && (
            <Input
              label="Cover image description (alt text)"
              value={project.photoAlts?.[project.cover]?.en ?? project.title.en}
              onChange={(en) =>
                update({
                  photoAlts: {
                    ...project.photoAlts,
                    [project.cover!]: {
                      en,
                      te: project.photoAlts?.[project.cover!]?.te ?? "",
                    },
                  },
                })
              }
            />
          )}
          {project.cover && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => update({ cover: undefined })}
            >
              Remove cover from draft
            </button>
          )}
        </section>
        <section className="scroll-mt-24 space-y-5" aria-labelledby="project-stages">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="project-stages" className="text-2xl font-bold">
              4. Optional stages
            </h2>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() =>
                update({
                  stages: [
                    ...project.stages,
                    { name: { en: "", te: "" }, date: "", photos: [] },
                  ],
                })
              }
            >
              Add stage
            </button>
          </div>
          <p className="text-sm text-content-muted">
            For each stage, enter a name and date. Images are optional.
            {otherImageCount > 5
              ? ` This existing project has ${otherImageCount} additional images. Remove images before adding more.`
              : ` ${otherImageCount} of 5 additional images used, excluding the cover.`}
          </p>
          {project.stages.map((s, index) => (
            <article key={index} className="card space-y-4">
              <h3 className="text-lg font-bold">Stage {index + 1}</h3>
              <div className="grid gap-5 sm:grid-cols-2">
                <Translation
                  label="Stage name"
                  value={s.name}
                  language={language}
                  onChange={(name) => stage(index, { name })}
                />
                <Input
                  label="Stage date"
                  type="date"
                  value={s.date}
                  onChange={(date) => stage(index, { date })}
                />
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  className="btn btn-secondary"
                  disabled={index === 0}
                  onClick={() => {
                    const stages = [...project.stages];
                    [stages[index - 1], stages[index]] = [
                      stages[index],
                      stages[index - 1],
                    ];
                    update({ stages });
                  }}
                >
                  Move up
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                    if (window.confirm("Remove this stage from the draft?"))
                      update({
                        stages: project.stages.filter((_, i) => i !== index),
                      });
                  }}
                >
                  Remove stage
                </button>
              </div>
              <ul className="grid gap-4 sm:grid-cols-2">
                {s.photos.map((ref, i) => (
                  <li
                    key={ref}
                    className="space-y-3 rounded-lg border border-stroke p-3"
                  >
                    <Photo
                      refValue={
                        ref.startsWith("/api/")
                          ? ref
                          : `/images/projects/${project.slug}/${ref}`
                      }
                      alt={project.photoAlts?.[ref]?.en ?? s.name.en}
                    />
                    <Translation
                      label="Image alt text"
                      value={
                        project.photoAlts?.[ref] ?? {
                          en: s.name.en,
                          te: s.name.te,
                        }
                      }
                      language={language}
                      onChange={(alt) =>
                        update({
                          photoAlts: { ...project.photoAlts, [ref]: alt },
                        })
                      }
                    />
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() =>
                        stage(index, {
                          photos: s.photos.filter((_, n) => n !== i),
                        })
                      }
                    >
                      Remove image from draft
                    </button>
                  </li>
                ))}
              </ul>
              {otherImageCount < 5 && (
                <Upload
                  ensureProject={ensureProject}
                  defaultAlt={s.name}
                  onBusy={setUploading}
                  onUpload={(ref, alt, base) => otherImageUploaded(ref, alt, base, index)}
                />
              )}
            </article>
          ))}
        </section>
        <section
          className="card scroll-mt-24 space-y-5"
          aria-labelledby="project-testimonial"
        >
          <h2 id="project-testimonial" className="text-2xl font-bold">
            5. Customer Review (optional)
          </h2>
          <label className="flex min-h-11 items-center gap-3">
            <input
              type="checkbox"
              checked={!!project.testimonial}
              onChange={(e) =>
                update({
                  testimonial: e.target.checked
                    ? { name: empty, location: empty, quote: empty }
                    : null,
                })
              }
            />
            Include a customer review
          </label>
          {project.testimonial &&
            (["name", "location", "quote"] as const).map((key) => (
              <Translation
                key={key}
                label={
                  key === "name"
                    ? "Customer name"
                    : key === "location"
                      ? "Customer location"
                      : "Customer review"
                }
                language={language}
                multiline={key === "quote"}
                value={project.testimonial![key]}
                onChange={(value) =>
                  update({
                    testimonial: { ...project.testimonial!, [key]: value },
                  })
                }
              />
            ))}
        </section>
      </fieldset>
      <div className="card sticky bottom-0 z-20 flex flex-wrap gap-3 pb-[max(1rem,env(safe-area-inset-bottom))] shadow-lg">
        <button
          type="submit"
          className="btn btn-primary"
          disabled={busy || uploading}
        >
          {busy ? "Saving…" : "Save"}
        </button>
        {record && (
          <>
            <a
              aria-disabled={dirty}
              href={dirty ? undefined : `/admin/projects/${record.id}/preview/`}
              target="_blank"
              rel="noopener"
              className="btn btn-secondary"
            >
              Preview saved draft
            </a>
          </>
        )}
        {dirty && (
          <p className="w-full text-sm text-content-muted">
            Save to enable a preview of your latest changes.
          </p>
        )}
      </div>
    </form>
  );
}
