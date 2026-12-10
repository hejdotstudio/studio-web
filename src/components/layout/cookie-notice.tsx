"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { GoArrow } from "@/components/ui/go";
import { useI18n } from "@/i18n/client";
import { useSuggestedLocale } from "./language-suggestion";
import { Note } from "./note";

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
    <Note label={ui.cookies.label}>
      <p>{ui.cookies.message}</p>
      <div className="acts">
        <button
          type="button"
          onClick={dismiss}
          className="go"
          data-label={ui.cookies.ok}
        >
          {ui.cookies.ok}
          <GoArrow />
        </button>
        <Link href={href("/privacy")} onClick={dismiss} className="tl">
          {ui.privacy}
        </Link>
      </div>
    </Note>
  );
}
