"use client";

/**
 * A script that runs while the HTML is parsed, before first paint. React warns when it
 * renders a <script>, and a script it inserts never runs anyway, so on the client it's
 * marked as plain text (the pattern from Next's "Preventing flash" guide).
 */
export function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
