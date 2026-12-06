"use client";

import {
  useEffect,
  useRef,
  type ComponentPropsWithoutRef,
  type ElementType,
} from "react";

type GlideProps<T extends ElementType> = {
  /** The element to render, e.g. "nav" or "ul". */
  as?: T;
  /** Which descendants the pill moves to. */
  item?: string;
  /** Changes when the current item does (e.g. the path), so the pill moves to it. */
  watch?: unknown;
} & Omit<ComponentPropsWithoutRef<T>, "as">;

/**
 * A group of links with one highlight pill that glides to whichever item is hovered or
 * focused, and rests on the current one (`aria-current`) otherwise.
 *
 * Positions come from offsetLeft/Top, which ignore transforms, so it also works inside a
 * menu that scales in. Style it with `.glide` (see globals.css).
 */
export function Glide<T extends ElementType = "div">({
  as,
  item = "a",
  watch,
  className,
  children,
  ...rest
}: GlideProps<T>) {
  const Tag: ElementType = as ?? "div";
  // Inside a list the pill has to be a list item itself.
  const Pill = (Tag === "ul" || Tag === "ol" ? "li" : "span") as ElementType;
  const box = useRef<HTMLElement>(null);
  const pill = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = box.current;
    const glide = pill.current;
    if (!root || !glide) return;
    let target: HTMLElement | null = null;

    const place = (el: HTMLElement | null) => {
      target = el;
      if (!el) {
        glide.classList.remove("on");
        return;
      }
      // Appearing: jump into place and fade in, instead of sliding from the last spot.
      const appearing = !glide.classList.contains("on");
      if (appearing) glide.classList.add("snap");
      let x = 0;
      let y = 0;
      for (
        let node: HTMLElement | null = el;
        node && node !== root;
        node = node.offsetParent as HTMLElement | null
      ) {
        x += node.offsetLeft;
        y += node.offsetTop;
      }
      glide.style.setProperty("--x", `${x}px`);
      glide.style.setProperty("--y", `${y}px`);
      glide.style.setProperty("--w", `${el.offsetWidth}px`);
      glide.style.setProperty("--h", `${el.offsetHeight}px`);
      if (appearing) {
        void glide.offsetWidth; // apply the position before turning transitions back on
        glide.classList.remove("snap");
      }
      glide.classList.add("on");
    };

    const current = () =>
      root.querySelector<HTMLElement>(
        `${item}[aria-current]:not([aria-current="false"])`,
      );
    const toItem = (event: Event) => {
      const el = (event.target as Element).closest<HTMLElement>(item);
      if (el && root.contains(el) && el !== target) place(el);
    };
    const toCurrent = () => place(current());
    const onFocusOut = (event: FocusEvent) => {
      if (!root.contains(event.relatedTarget as Node)) toCurrent();
    };

    toCurrent();
    // Fonts loading or the window resizing moves the items.
    const resize = new ResizeObserver(() => place(target));
    resize.observe(root);

    root.addEventListener("pointerover", toItem);
    root.addEventListener("focusin", toItem);
    root.addEventListener("pointerleave", toCurrent);
    root.addEventListener("focusout", onFocusOut);
    return () => {
      resize.disconnect();
      root.removeEventListener("pointerover", toItem);
      root.removeEventListener("focusin", toItem);
      root.removeEventListener("pointerleave", toCurrent);
      root.removeEventListener("focusout", onFocusOut);
    };
  }, [item, watch]);

  return (
    <Tag
      ref={box}
      className={className ? `glider ${className}` : "glider"}
      {...rest}
    >
      <Pill ref={pill} className="glide" aria-hidden />
      {children}
    </Tag>
  );
}
