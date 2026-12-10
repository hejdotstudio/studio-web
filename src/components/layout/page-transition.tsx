"use client";

import { useLenis } from "lenis/react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

const OUT_MS = 180;
const IN_MS = 650;
// If the next page takes longer than this, show whatever is there.
const MAX_WAIT_MS = 4000;
const EASE_OUT = "cubic-bezier(0.4, 0, 1, 1)";
// The same soft landing as the scroll reveals.
const EASE_IN = "cubic-bezier(0.22, 1, 0.36, 1)";

/**
 * Soft page changes: internal link clicks are caught first (capture phase, before Next's
 * <Link> runs). The page fades and lifts away, the route changes, and the new page fades and
 * rises in while its headline plays its own entrance. The header stays put throughout.
 *
 * Links to a #section on the current page scroll there smoothly instead. Skipped for reduced
 * motion, modified clicks, new tabs, downloads, external links and language switches.
 * Back/forward stays instant.
 */
export function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const lenis = useLenis();
  const arrivedRef = useRef<(() => void) | null>(null);
  const busyRef = useRef(false);
  const lenisRef = useRef(lenis);

  useEffect(() => {
    lenisRef.current = lenis;
  }, [lenis]);

  // The new route has rendered: let the waiting transition continue.
  useEffect(() => {
    arrivedRef.current?.();
    arrivedRef.current = null;
    // Smooth scrolling measures the page once; a new page has a new height.
    lenisRef.current?.resize();
  }, [pathname]);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    // Everything below the header: the page and the dark closing block.
    const page = () =>
      [
        document.getElementById("main"),
        document.querySelector(".finale"),
      ].filter((el): el is HTMLElement => el !== null);

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
        return;
      const anchor = (event.target as Element | null)?.closest("a");
      if (!anchor || !anchor.href || anchor.hasAttribute("download")) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("hreflang")) return; // language switch: a full load

      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;

      // Same page: scroll to the section, or to the top.
      if (url.pathname === window.location.pathname) {
        event.preventDefault();
        const target = url.hash
          ? document.getElementById(decodeURIComponent(url.hash.slice(1)))
          : null;
        const top = target ? anchorTop(target) : 0;
        if (lenisRef.current && !reducedMotion.matches)
          lenisRef.current.scrollTo(top);
        else window.scrollTo({ top });
        if (url.hash) history.replaceState(null, "", url.hash);
        // The keyboard follows the scroll: the next Tab starts in that section.
        if (target) moveFocus(target);
        return;
      }

      if (reducedMotion.matches) return;
      event.preventDefault();
      // One transition at a time: clicks during a transition are ignored, not queued.
      if (busyRef.current) return;
      void run(url);
    };

    const run = async (url: URL) => {
      busyRef.current = true;
      const href = url.pathname + url.search + url.hash;
      const root = document.documentElement;

      // 1. Out: the page fades and lifts a little.
      await Promise.all(
        page().map(
          (el) =>
            el.animate(
              [
                { opacity: 1, transform: "none" },
                { opacity: 0, transform: "translateY(-8px)" },
              ],
              { duration: OUT_MS, easing: EASE_OUT, fill: "forwards" },
            ).finished,
        ),
      );

      // 2. Navigate while it's invisible. Page intros wait (see globals.css).
      root.dataset.transitioning = "";
      const arrived = new Promise<void>(
        (resolve) => (arrivedRef.current = resolve),
      );
      router.push(href, { scroll: false });
      await Promise.race([arrived, wait(MAX_WAIT_MS)]);
      await nextFrame();
      const target = url.hash
        ? document.getElementById(decodeURIComponent(url.hash.slice(1)))
        : null;
      const top = target ? anchorTop(target) : 0;
      lenisRef.current?.resize();
      lenisRef.current?.scrollTo(top, { immediate: true, force: true });
      window.scrollTo(0, top);
      // Like a full page load, the keyboard starts over on the new page: from its section,
      // or from the top of its content, rather than on the link that's now gone.
      const start = target ?? document.getElementById("main");
      if (start) moveFocus(start);

      // 3. In: the new page fades and rises; its headline plays its own entrance.
      delete root.dataset.transitioning;
      const els = page();
      els.forEach((el) => el.getAnimations().forEach((a) => a.cancel()));
      await Promise.all(
        els.map(
          (el) =>
            el.animate(
              [
                { opacity: 0, transform: "translateY(12px)" },
                { opacity: 1, transform: "none" },
              ],
              { duration: IN_MS, easing: EASE_IN },
            ).finished,
        ),
      );
      busyRef.current = false;
    };

    // Window capture runs before React's listeners, so <Link> sees the prevented click.
    window.addEventListener("click", onClick, { capture: true });
    return () =>
      window.removeEventListener("click", onClick, { capture: true });
  }, [router]);

  return null;
}

/** Where a section sits on the page, leaving room above it. */
function anchorTop(target: HTMLElement) {
  return Math.max(0, target.getBoundingClientRect().top + window.scrollY - 20);
}

/** Moves focus to a section without scrolling, so the next Tab continues from there. */
function moveFocus(target: HTMLElement) {
  if (!target.matches("a[href], button, input, select, textarea, [tabindex]"))
    target.setAttribute("tabindex", "-1");
  target.focus({ preventScroll: true });
}

function wait(ms: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

function nextFrame() {
  return new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
}
