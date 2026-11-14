"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { localizePath, splitLocale } from "@/i18n/config";
import { cn } from "@/lib/cn";

export function NavLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  // Normalized, so the internal /en path English pages are prerendered at matches "/work".
  const { locale, path } = splitLocale(usePathname());
  const pathname = localizePath(locale, path);
  const active = pathname === href || pathname.startsWith(`${href}/`);

  // Pixel labels, like keys in a game menu: hovering fills the key grey, and the current
  // page is a solid cobalt key.
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "label inline-flex h-9 items-center pixel-corners px-3 transition-colors duration-100",
        active ? "bg-cobalt text-paper" : "text-ink hover:bg-surface",
      )}
    >
      {children}
    </Link>
  );
}
