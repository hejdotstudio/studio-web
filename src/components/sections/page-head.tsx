import Image from "next/image";
import type { ReactNode } from "react";
import type { HeadArt } from "@/content/art";

/**
 * The blue sky every inner page opens with: a bracketed label, the title and a lede, and,
 * on pages that have one, a wide scene from the illustrated Ostrava along the bottom. It
 * works like the home hero's city, only lower.
 */
export function PageHead({
  label,
  title,
  lede,
  art,
  children,
}: {
  label?: string;
  title: string;
  lede?: string;
  art?: HeadArt & { alt: string };
  children?: ReactNode;
}) {
  return (
    <section className={art ? "phead has-art" : "phead"}>
      <div className="wrap phead-in">
        <div className="phead-txt">
          {label && <p className="phead-label">{label}</p>}
          <h1 className="h1">{title}</h1>
          {lede && <p className="lede">{lede}</p>}
          {children}
        </div>
      </div>
      {art && (
        <div className="phead-scene">
          <Image
            src={art.src}
            alt={art.alt}
            width={art.width}
            height={art.height}
            sizes="100vw"
            loading="eager"
            fetchPriority="high"
          />
        </div>
      )}
    </section>
  );
}
