"use client";

import { useEffect, useRef } from "react";
import { ChatIcon } from "./Icons";

export function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="font-semibold text-content">{label}</label>
      {children}
      {error && <p id={`${id}-error`} className="mt-1 text-sm font-semibold text-link">{error}</p>}
    </div>
  );
}

export const errorProps = (id: string, error?: string) =>
  ({ id, "aria-invalid": error ? true : undefined, "aria-describedby": error ? `${id}-error` : undefined }) as const;

/** Hidden from people; bots that fill every field give themselves away. */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px]">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" />
    </div>
  );
}

export function SuccessPanel({ title, message, whatsappHref, whatsappLabel, editLabel, onEdit }: {
  title: string; message: string; whatsappHref: string; whatsappLabel: string; editLabel: string; onEdit: () => void;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus(), []);

  return (
    <div role="status" className="rounded-xl border-2 border-stroke bg-surface-soft p-5 text-content">
      <h3 ref={heading} tabIndex={-1} className="text-xl font-bold text-content">{title}</h3>
      <p className="mt-2">{message}</p>
      <div className="mt-4 flex flex-wrap gap-3">
        <a href={whatsappHref} target="_blank" rel="noopener" className="btn btn-whatsapp border border-teal-dark"><ChatIcon />{whatsappLabel}</a>
        <button type="button" onClick={onEdit} className="btn btn-secondary">{editLabel}</button>
      </div>
    </div>
  );
}
