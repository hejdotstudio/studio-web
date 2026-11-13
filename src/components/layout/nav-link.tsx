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

  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "relative rounded-sm py-1 text-[0.9375rem] transition-colors duration-150",
        "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 after:ease-out-soft hover:after:scale-x-100",
        active ? "text-ink after:scale-x-100" : "text-ink-muted hover:text-ink",
      )}
    >
      {children}
    </Link>
  );
}
