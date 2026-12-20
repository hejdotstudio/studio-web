import Image from "next/image";
import Link from "next/link";
import { Go } from "@/components/ui/go";
import type { Service } from "@/content/services";
import { twoDigits } from "@/i18n/format";

/**
 * The four services as (ant)-style panels, edge to edge and a screen tall: a tinted half
 * with the name, what's included and the way in; the other half a scene from the
 * illustrated Ostrava. On wide screens each panel sticks as it reaches the top and the
 * next slides over it, while the covered one sinks back (all in styles/service-panels.css). A row of
 * the four names marks which one you're on.
 */
export function ServicePanels({
  services,
  href,
  more,
  headingLevel = 3,
}: {
  services: Service[];
  href: (path: string) => string;
  more: string;
  headingLevel?: 2 | 3;
}) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <div className="panels">
      {services.map((service, i) => {
        const to = href(`/services/${service.slug}`);
        return (
          <article key={service.slug} className={`panel t${i}`}>
            <div className="panel-txt">
              <ul className="panel-tabs" aria-hidden>
                {services.map((tab, j) => (
                  <li key={tab.slug} className={i === j ? "on" : undefined}>
                    {tab.name}
                  </li>
                ))}
              </ul>
              <span className="panel-n" aria-hidden>
                ({twoDigits(i + 1)})
              </span>
              <H className="panel-name">{service.name}</H>
              <p className="panel-short">{service.short}</p>
              <ul className="chips">
                {service.includes.slice(0, 4).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Go href={to} label={more}>
                {more} <span className="vh">{service.name}</span>
              </Go>
            </div>
            <Link className="panel-art" href={to} tabIndex={-1} aria-hidden>
              <Image
                src={`/art/${service.slug}.jpg`}
                alt=""
                width={1440}
                height={1800}
                sizes="(min-width: 800px) 50vw, 100vw"
              />
            </Link>
          </article>
        );
      })}
    </div>
  );
}
