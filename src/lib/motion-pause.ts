import { useSyncExternalStore } from "react";

// Whether the visitor has paused the decorative motion (the hero and CTA pixels, the typing
// word). Shared by every pause button, so pausing one pauses all. Kept in memory only: it
// holds while browsing the site and resets on a full reload, because the cookie note
// promises that only the language choice is stored on the device.

let paused = false;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function setMotionPaused(value: boolean) {
  paused = value;
  // Lets CSS-only motion (the typing cursor's blink) stop too.
  document.documentElement.toggleAttribute("data-motion-paused", value);
  listeners.forEach((listener) => listener());
}

export function useMotionPaused() {
  return useSyncExternalStore(
    subscribe,
    () => paused,
    () => false,
  );
}
