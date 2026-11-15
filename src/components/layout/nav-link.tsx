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

  // Plain Geist links that turn cobalt on hover, with a cobalt underline growing in from the
  // left (and shrinking back on leave); the current page stays cobalt and underlined.
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "relative py-1 text-[0.9375rem] transition-colors duration-200",
        "after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:bg-cobalt after:transition-transform after:duration-300 after:ease-out-soft motion-reduce:after:transition-none",
        active
          ? "text-cobalt after:scale-x-100"
          : "text-ink-muted after:scale-x-0 hover:text-cobalt hover:after:scale-x-100",
      )}
    >
      {children}
    </Link>
  );
}
