"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
export function SignIn() {
  const router = useRouter();
  const [busy, setBusy] = useState(false),
    [error, setError] = useState("");
  return (
    <form
      className="card mt-6 space-y-5"
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        setError("");
        const data = new FormData(e.currentTarget);
        try {
          const response = await fetch("/api/admin/session/", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              identifier: data.get("identifier"),
              password: data.get("password"),
            }),
          });
          if (!response.ok) {
            setError((await response.json()).message);
            return;
          }
          router.replace("/admin/projects/");
          router.refresh();
        } catch {
          setError("Could not connect. Please try again.");
        } finally {
          setBusy(false);
        }
      }}
    >
      <label className="block font-semibold">
        Email or phone number
        <input
          name="identifier"
          className="field"
          type="text"
          autoComplete="username"
          required
          maxLength={254}
          placeholder="Email or +91 phone number"
        />
      </label>
      <label className="block font-semibold">
        Password
        <input
          name="password"
          className="field"
          type="password"
          autoComplete="current-password"
          required
          maxLength={256}
        />
      </label>
      {error && (
        <p role="alert" className="text-link">
          {error}
        </p>
      )}
      <button disabled={busy} className="btn btn-primary w-full">
        {busy ? "Signing in…" : "Sign in"}
      </button>
      <p className="text-sm text-content-muted">
        Sessions expire after eight hours. For account recovery, contact the
        Supabase project owner.
      </p>
    </form>
  );
}
