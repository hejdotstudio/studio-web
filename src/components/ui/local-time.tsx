"use client";

import { useSyncExternalStore } from "react";
import { localeTags, type Locale } from "@/i18n/config";

/** Live local time for a time zone, e.g. "14:32 CET". The colon blinks once a second. */
export function LocalTime({ timeZone, locale }: { timeZone: string; locale: Locale }) {
  const time = useSyncExternalStore(
    subscribe,
    () => format(timeZone, locale),
    () => "",
  );
  if (!time) return <span className="tabular-nums">--:--</span>;

  const [clock, zone] = time.split(" ");
  const [hours, minutes] = clock.split(":");
  return (
    <time className="tabular-nums" suppressHydrationWarning>
      {hours}
      <span className="motion-safe:animate-[blink_2s_steps(1)_infinite]">:</span>
      {minutes} {zone}
    </time>
  );
}

function subscribe(onChange: () => void) {
  const id = setInterval(onChange, 10_000);
  return () => clearInterval(id);
}

function format(timeZone: string, locale: Locale) {
  return new Intl.DateTimeFormat(localeTags[locale], {
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
    timeZone,
    timeZoneName: "short",
  }).format(new Date());
}
