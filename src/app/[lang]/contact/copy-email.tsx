"use client";

import { useState } from "react";
import { Check, Copy } from "@/components/ui/icons";

/** Copies the email address, and confirms with a check for a moment. */
export function CopyEmail({
  email,
  label,
  done,
}: {
  email: string;
  label: string;
  done: string;
}) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className={copied ? "mp-copy done" : "mp-copy"}
      aria-label={copied ? done : label}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
        } catch {
          // Clipboard blocked: the address is still there to select.
        }
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      }}
    >
      <span className="cp-a">
        <Copy />
      </span>
      <span className="cp-b">
        <Check />
      </span>
    </button>
  );
}
