"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { MenuIcon } from "./Icons";

type Item = { href: string; label: string };

export function NavLinks({ items, menuLabel, navLabel }: { items: Item[]; menuLabel: string; navLabel: string }) {
  const pathname = usePathname().replace(/\/$/, "");
  const menu = useRef<HTMLDetailsElement>(null);

  const links = (className: string) =>
    items.map((item) => (
      <li key={item.href}>
        <Link
          href={item.href}
          aria-current={pathname === item.href ? "page" : undefined}
          onClick={() => menu.current?.removeAttribute("open")}
          className={className}
        >
          {item.label}
        </Link>
      </li>
    ));

  return (
    <>
      <details ref={menu} className="group xl:hidden">
        <summary className="btn cursor-pointer list-none border border-line px-3 text-navy [&::-webkit-details-marker]:hidden">
          <MenuIcon />
          <span className="sr-only sm:not-sr-only">{menuLabel}</span>
        </summary>
        <nav aria-label={navLabel} className="absolute inset-x-0 top-full max-h-[70vh] overflow-y-auto border-b border-line bg-white shadow-lg">
          <ul className="wrap grid grid-cols-2 gap-x-4 py-3 sm:grid-cols-3">
            {links("flex min-h-12 items-center font-medium text-navy aria-[current=page]:text-orange-dark aria-[current=page]:underline")}
          </ul>
        </nav>
      </details>
      <nav aria-label={navLabel} className="order-last hidden w-full border-t border-line xl:block">
        <ul className="flex flex-wrap justify-between">
          {links("flex min-h-11 items-center text-sm font-medium text-navy hover:text-orange-dark aria-[current=page]:text-orange-dark aria-[current=page]:underline underline-offset-4")}
        </ul>
      </nav>
    </>
  );
}
