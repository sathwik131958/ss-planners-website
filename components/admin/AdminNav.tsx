"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
export function AdminNav() {
  const router = useRouter();
  const [error, setError] = useState("");
  return (
    <nav
      aria-label="Admin navigation"
      className="mb-6 flex flex-wrap items-center gap-3"
    >
      <Link
        className="btn btn-secondary"
        prefetch={false}
        href="/admin/projects/"
      >
        Projects
      </Link>
      <a
        className="btn btn-secondary"
        href="/en/"
        target="_blank"
        rel="noopener"
      >
        View website
      </a>
      <Link
        className="btn btn-secondary"
        prefetch={false}
        href="/admin/agreement/"
      >
        Agreement
      </Link>
      <button
        className="btn btn-secondary sm:ml-auto"
        onClick={async () => {
          try {
            const r = await fetch("/api/admin/session/", { method: "DELETE" });
            if (!r.ok) throw new Error();
            router.replace("/admin/sign-in/");
            router.refresh();
          } catch {
            setError("Sign-out failed. Please try again.");
          }
        }}
      >
        Sign out
      </button>
      {error && <p role="alert">{error}</p>}
    </nav>
  );
}
