"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { quietButton, smallButton } from "@/components/ui/buttons";
import { gtmId } from "@/content/analytics";
import { useI18n } from "@/i18n/client";
import { reopenConsent, setConsent, useConsentPrompt } from "@/lib/consent";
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

const card =
  "suggestion fixed bottom-4 left-4 z-40 flex w-[calc(100vw-2rem)] max-w-sm flex-col gap-4 rounded-3xl bg-paper p-5 text-ink shadow-shot sm:bottom-8 sm:left-8";

/**
 * The cookie card. With Tag Manager configured it asks for consent to Google Analytics: Accept and Reject
 * are equal buttons, nothing from Google loads before Accept, and "Cookie settings" in the
 * footer brings it back. Without analytics it only says the site sets no cookies.
 * Either way it waits until the language suggestion is gone so the two cards never stack.
 */
export function CookieNotice() {
  const suggesting = useSuggestedLocale() !== null;
  if (suggesting) return null;
  return gtmId ? <ConsentBanner /> : <NoCookiesNote />;
}

function ConsentBanner() {
  const { ui, href } = useI18n();
  const open = useConsentPrompt();
  if (!open) return null;

  return (
    <aside aria-label={ui.cookies.label} className={card}>
      <p className="text-[0.9375rem]">{ui.cookies.consentMessage}</p>
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => setConsent("granted")}
          className={smallButton}
        >
          {ui.cookies.accept}
        </button>
        <button
          type="button"
          onClick={() => setConsent("denied")}
          className={smallButton}
        >
          {ui.cookies.reject}
        </button>
        <Link
          href={href("/privacy#analytics")}
          className={`${quietButton} ml-2`}
        >
          {ui.privacy}
        </Link>
      </div>
    </aside>
  );
}

function NoCookiesNote() {
  const { ui, href } = useI18n();
  const seen = useSyncExternalStore(subscribe, readDismissed, () => true);
  if (seen) return null;

  return (
    <aside aria-label={ui.cookies.label} className={card}>
      <p className="text-[0.9375rem]">{ui.cookies.message}</p>
      <div className="flex items-center gap-5">
        <button type="button" onClick={dismiss} className={smallButton}>
          {ui.cookies.ok}
        </button>
        <Link
          href={href("/privacy#cookies")}
          onClick={dismiss}
          className={quietButton}
        >
          {ui.privacy}
        </Link>
      </div>
    </aside>
  );
}

/** Reopens the consent banner; shown in the footer only when analytics is configured. */
export function CookieSettings({ className }: { className?: string }) {
  const { ui } = useI18n();
  if (!gtmId) return null;
  return (
    <button
      type="button"
      onClick={reopenConsent}
      className={`cursor-pointer uppercase ${className ?? ""}`}
    >
      {ui.cookies.settings}
    </button>
  );
}
