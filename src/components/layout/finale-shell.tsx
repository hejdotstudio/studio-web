"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Dots } from "@/components/ui/dots";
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
      {/* Contact has no call to action: a light touch of the dots behind the footer. */}
      {isContact ? <Dots level={0.32} className="fin-dots" /> : cta}
      {children}
    </div>
  );
}
