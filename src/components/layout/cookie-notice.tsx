"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { buttonClasses } from "@/components/ui/button";
import { useI18n } from "@/i18n/client";
import { useSuggestedLocale } from "./language-suggestion";

const NOTICE_KEY = "hej-cookie-notice";

const listeners = new Set<() => void>();

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  return () => listeners.delete(onChange);
}

let dismissed = false;

function readDismissed() {
  if (dismissed) return true;
  try {
    return localStorage.getItem(NOTICE_KEY) !== null;
  } catch {
    return false;
  }
}

function dismiss() {
  try {
    localStorage.setItem(NOTICE_KEY, "1");
  } catch {
    // Without storage the notice closes until the next full page load.
  }
  dismissed = true;
  listeners.forEach((listener) => listener());
}

/**
 * Tells visitors the site sets no cookies and doesn't track them. It asks for nothing, since
 * there is nothing to consent to: once analytics or embeds arrive, this becomes a consent banner.
 * It waits until the language suggestion is gone so the two cards never stack.
 */
export function CookieNotice() {
  const { ui, href } = useI18n();
  const suggesting = useSuggestedLocale() !== null;
  const seen = useSyncExternalStore(subscribe, readDismissed, () => true);

  if (seen || suggesting) return null;

  return (
    <aside
      aria-label={ui.cookies.label}
      className="suggestion fixed bottom-4 left-4 z-40 flex w-[calc(100vw-2rem)] max-w-sm flex-col gap-4 pixel-frame pixel-shadow p-4 text-ink [--pixel-fill:var(--color-paper)] [--pixel-line:var(--color-line)] sm:bottom-8 sm:left-8"
    >
      <p className="text-[0.9375rem]">{ui.cookies.message}</p>
      <div className="flex items-center gap-5">
        <button
          type="button"
          onClick={dismiss}
          className={buttonClasses({ size: "sm" })}
        >
          {ui.cookies.ok}
        </button>
        <Link
          href={href("/privacy#cookies")}
          onClick={dismiss}
          className={buttonClasses({ variant: "quiet", size: "sm" })}
        >
          {ui.privacy}
        </Link>
      </div>
    </aside>
  );
}
