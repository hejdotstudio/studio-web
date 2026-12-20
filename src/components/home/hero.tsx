import Image from "next/image";
import { Go } from "@/components/ui/go";
import type { Dictionary } from "@/i18n/dictionaries";

/**
 * The opening: the headline in the blue sky over illustrated Ostrava (Vítkovice's blast
 * furnaces and Bolt Tower, the headframes, the New Town Hall), the city falling into night
 * at the bottom. The city is four layers cut from one picture (public/art/hero/): the
 * ridge, the far panel blocks, the landmarks and the dark rooftops. As you scroll, the far
 * ones lag behind the near ones, so the city gains depth.
 */
const LAYERS = ["0-ridge.jpg", "1-far.webp", "2-mid.webp", "3-front.webp"];

export function Hero({
  copy,
  alt,
  href,
}: {
  copy: Dictionary["home"]["hero"];
  alt: string;
  href: (path: string) => string;
}) {
  return (
    <section className="hero">
      <div className="wrap hero-in">
        <h1 className="hero-title">{copy.title}</h1>
        <p className="hero-lede">{copy.lede}</p>
        <div className="acts">
          <Go href={href("/contact")} tone="sun">
            {copy.primary}
          </Go>
          <Go href={href("/services")} tone="line">
            {copy.secondary}
          </Go>
        </div>
      </div>
      <div className="hero-city" role="img" aria-label={alt}>
        {LAYERS.map((file, i) => (
          <Image
            key={file}
            className={`hero-layer l${i}`}
            src={`/art/hero/${file}`}
            alt=""
            fill
            sizes="100vw"
            loading="eager"
            fetchPriority={i >= 2 ? "high" : "auto"}
          />
        ))}
      </div>
    </section>
  );
}
