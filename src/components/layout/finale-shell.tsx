"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { splitLocale } from "@/i18n/config";

/** The dark closing block. On Contact it skips the call to action. */
export function FinaleShell({
  cta,
  children,
}: {
  cta: ReactNode;
  children: ReactNode;
}) {
  const { path } = splitLocale(usePathname());
  const isContact = path === "/contact";
  return (
    <div className={isContact ? "finale flat" : "finale"} data-dark>
      {/* Contact has no call to action: just the footer. */}
      {!isContact && cta}
      {children}
    </div>
  );
}
