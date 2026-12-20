import { City } from "@/components/ui/city";
import { Go } from "@/components/ui/go";
import type { Dictionary } from "@/i18n/dictionaries";

/**
 * The opening: the headline in the blue sky over illustrated Ostrava (Vítkovice's blast
 * furnaces and Bolt Tower, the headframes, the New Town Hall), the city falling into night
 * at the bottom. The city is four layers cut from one picture (public/art/hero/): the
 * ridge, the far panel blocks, the landmarks and the dark rooftops. As you scroll, the far
 * ones lag behind the near ones, so the city gains depth.
 */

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
      <City className="hero-city" label={alt} priority />
    </section>
  );
}
