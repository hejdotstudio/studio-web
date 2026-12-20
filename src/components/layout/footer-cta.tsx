"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { splitLocale } from "@/i18n/config";

/** The closing call, everywhere but the contact page, which is that call already. */
export function FooterCta({ children }: { children: ReactNode }) {
  const { path } = splitLocale(usePathname());
  return path === "/contact" ? null : children;
}
