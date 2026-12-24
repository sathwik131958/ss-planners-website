"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { MenuIcon } from "./Icons";

type Item = { href: string; label: string; key: string };

export function NavLinks({ items, menuLabel, navLabel, moreLabel }: { items: Item[]; menuLabel: string; navLabel: string; moreLabel: string }) {
  const pathname = usePathname().replace(/\/$/, "");
  const menu = useRef<HTMLDetailsElement>(null);
  const more = useRef<HTMLDetailsElement>(null);
  const primary = items.filter((item) => ["projects", "packages", "contact"].includes(item.key));
  const secondary = items.filter((item) => !["projects", "packages", "contact"].includes(item.key));
  const publicItems = items.filter((item) => item.key !== "admin");
  const adminItem = items.filter((item) => item.key === "admin");

  const links = (subset: Item[]) =>
    subset.map((item) => (
      <li key={item.href}>
        <Link
          href={item.href}
          aria-current={pathname === item.href.replace(/\/$/, "") ? "page" : undefined}
          prefetch={item.key === "admin" ? false : undefined}
          onClick={() => { menu.current?.removeAttribute("open"); more.current?.removeAttribute("open"); }}
          className="flex min-h-11 items-center rounded-md px-3 font-semibold text-content hover:bg-surface-soft aria-[current=page]:text-link aria-[current=page]:underline underline-offset-4"
        >
          {item.label}
        </Link>
      </li>
    ));

  return (
    <>
      <details ref={menu} className="group xl:hidden">
        <summary className="btn min-h-11 cursor-pointer list-none border border-stroke px-3 text-content [&::-webkit-details-marker]:hidden">
          <MenuIcon />
          <span className="sr-only sm:not-sr-only">{menuLabel}</span>
        </summary>
        <nav aria-label={navLabel} className="absolute inset-x-0 top-full max-h-[calc(100dvh-11rem-env(safe-area-inset-bottom))] overflow-y-auto overscroll-contain border-b border-stroke bg-surface shadow-lg">
          <div className="wrap py-3">
            <ul className="grid grid-cols-1 gap-1 sm:grid-cols-3">{links(primary)}</ul>
            <p className="mt-3 border-t border-stroke pt-3 text-sm font-bold text-content-muted">{moreLabel}</p>
            <ul className="grid grid-cols-2 gap-1 sm:grid-cols-3">{links(secondary)}</ul>
          </div>
        </nav>
      </details>
      <nav aria-label={navLabel} className="hidden min-w-0 flex-1 xl:block">
        <ul className="flex flex-wrap items-center justify-center gap-x-1 gap-y-0 text-sm 2xl:text-base">
          {links(publicItems)}
          <li>
            <details ref={more} className="relative">
              <summary className="flex min-h-11 cursor-pointer list-none items-center rounded-md px-3 font-semibold text-content hover:bg-surface-soft [&::-webkit-details-marker]:hidden">{moreLabel}<span aria-hidden="true" className="ml-1 text-xs">▾</span></summary>
              <ul className="absolute right-0 top-full z-50 w-52 rounded-lg border border-stroke bg-surface p-2 shadow-xl">{links(adminItem)}</ul>
            </details>
          </li>
        </ul>
      </nav>
    </>
  );
}
