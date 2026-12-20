import Image from "next/image";
import Link from "next/link";
import { Go } from "@/components/ui/go";
import type { Service } from "@/content/services";

/**
 * The four services as (ant)-style split panels, edge to edge: a tinted half with the
 * name, a line, what's included as tags and the way in; the other half a scene from the
 * illustrated Ostrava.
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
              <span className="panel-n" aria-hidden>
                ({String(i + 1).padStart(2, "0")})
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
                sizes="(min-width: 1360px) 624px, (min-width: 800px) 46vw, 92vw"
              />
            </Link>
          </article>
        );
      })}
    </div>
  );
}
