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

  // Set in Geist for readability (pixel type is for small meta details); a cobalt pixel
  // marks the current page and shows faintly on hover.
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "group inline-flex items-center gap-2 py-1 text-[0.9375rem] transition-colors duration-150",
        active ? "text-ink" : "text-ink-muted hover:text-ink",
      )}
    >
      <span
        aria-hidden
        className={cn(
          "size-1.5 shrink-0 bg-cobalt transition-opacity duration-150",
          active ? "opacity-100" : "opacity-0 group-hover:opacity-40",
        )}
      />
      {children}
    </Link>
  );
}
