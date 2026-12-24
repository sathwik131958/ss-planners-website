import { site } from "@/lib/site";

/** A simple text mark standing in for the business logo. */
export function Logo() {
  return (
    <span className="flex items-center gap-2">
      <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-md bg-navy text-lg font-extrabold text-white shadow-[inset_0_-4px_0_var(--color-orange)]">
        SS
      </span>
      <span className="hidden max-w-32 text-sm font-bold leading-tight text-content sm:block sm:max-w-none sm:text-base">{site.businessName}</span>
    </span>
  );
}
