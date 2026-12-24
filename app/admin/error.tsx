"use client";
import Link from "next/link";
export default function AdminError({ reset }: { reset: () => void }) {
  return (
    <div className="card space-y-4">
      <h1 className="text-2xl font-bold">Admin service unavailable</h1>
      <p>
        Check the service setup or try again. No project changes were discarded
        by this screen.
      </p>
      <button className="btn btn-primary" onClick={reset}>
        Try again
      </button>
      <Link className="btn btn-secondary" href="/admin/sign-in/">
        Sign in
      </Link>
    </div>
  );
}
