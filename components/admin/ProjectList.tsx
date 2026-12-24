"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import type { ProjectRecord } from "@/lib/project-model";
import { ImageWithFallback } from "@/components/ImageWithFallback";
export function ProjectList({ items }: { items: ProjectRecord[] }) {
  const router = useRouter();
  const [search, setSearch] = useState(""),
    [status, setStatus] = useState("");
  const [projects, setProjects] = useState(items);
  const [removingId, setRemovingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const shown = projects.filter(
    (p) =>
      (!status || p.status === status) &&
      `${p.document.title.en} ${p.document.title.te} ${p.document.location.en} ${p.slug}`
        .toLowerCase()
        .includes(search.toLowerCase()),
  );
  async function removeProject(project: ProjectRecord) {
    if (
      !window.confirm(
        `Remove "${project.document.title.en}" from the website and admin project list? Its Google Drive project images will move to Drive Trash.`,
      )
    ) return;
    setRemovingId(project.id);
    setError("");
    try {
      const response = await fetch(`/api/admin/projects/${project.id}/`, {
        method: "DELETE",
      });
      if (!response.ok) {
        const body = await response.json();
        throw new Error(body.message || "Project could not be removed.");
      }
      setProjects((current) => current.filter((item) => item.id !== project.id));
      router.refresh();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Project could not be removed.");
    } finally {
      setRemovingId(null);
    }
  }
  return (
    <>
      <div className="mb-6 grid gap-4 sm:grid-cols-[2fr_1fr]">
        <label className="font-semibold">
          Search projects
          <input
            className="field"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>
        <label className="font-semibold">
          Status
          <select
            className="field"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="">All statuses</option>
            {["draft", "published", "unpublished", "archived"].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
      </div>
      <p role="status" className="mb-4 text-content-muted">
        {shown.length} projects
      </p>
      {error && <p role="alert" className="mb-4 text-content">{error}</p>}
      <ul className="grid gap-4 md:grid-cols-2">
        {shown.map((p) => (
          <li className="card group flex min-w-0 flex-col gap-3" key={p.id}>
            {p.document.cover && <div className="project-cover-reveal relative aspect-[16/9] w-full overflow-hidden rounded-lg bg-surface-soft">
              <ImageWithFallback
                src={p.document.cover.startsWith("/api/") ? p.document.cover : `/images/projects/${p.slug}/${p.document.cover}`}
                alt={p.document.photoAlts?.[p.document.cover]?.en || p.document.title.en || "Project cover"}
                sizes="(min-width: 768px) 45vw, 100vw"
                fallback={<span className="absolute inset-0 grid place-items-center text-content-muted">Cover image unavailable</span>}
              />
            </div>}
            <span className="chip self-start bg-surface-soft">{p.status}</span>
            <h2 className="text-xl font-bold">{p.document.title.en}</h2>
            <p lang="te">{p.document.title.te}</p>
            <p className="text-content-muted">
              {p.document.location.en} · /{p.slug}/
            </p>
            <p className="text-sm text-content-muted">
              Updated{" "}
              {new Date(p.updated_at)
                .toISOString()
                .slice(0, 16)
                .replace("T", " ")}{" "}
              UTC
            </p>
            <div className="mt-auto flex flex-wrap gap-3">
              <a href={`/admin/projects/${p.id}/`} className="btn btn-primary">
                Edit project
              </a>
              <a
                href={`/admin/projects/${p.id}/preview/`}
                className="btn btn-secondary"
              >
                Preview saved draft
              </a>
              <button
                type="button"
                className="btn btn-secondary"
                disabled={removingId !== null}
                onClick={() => void removeProject(p)}
              >
                {removingId === p.id ? "Removing…" : "Remove project"}
              </button>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
