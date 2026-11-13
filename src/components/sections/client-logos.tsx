import { readFileSync } from "node:fs";
import { join } from "node:path";
import { SampleTag } from "@/components/ui/sample-tag";
import type { Client } from "@/content/clients";

/**
 * A quiet row of client logos with its label beside it, set apart by space, not rules.
 * Logos are inlined SVGs drawn in currentColor at one height, muted ink until hovered,
 * so no brand shouts and the row reads as one piece. Symbol-only logos get the name beside
 * them; clients without a logo yet show just their name.
 */
export function ClientLogos({
  label,
  clients,
}: {
  label: string;
  clients: Client[];
}) {
  if (clients.length === 0) return null;

  return (
    <section aria-labelledby="clients-label" className="container-page">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-16">
        <p
          id="clients-label"
          className="label flex shrink-0 items-center gap-3 text-ink-muted lg:w-44"
        >
          {label}
          {clients.some((client) => client.sample) && <SampleTag />}
        </p>
        <ul className="grid flex-1 grid-cols-2 items-center gap-x-8 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
          {clients.map((client) => (
            <li
              key={client.name}
              className="flex h-8 items-center gap-2.5 text-ink-muted transition-colors duration-300 hover:text-ink"
            >
              {client.logo && (
                <Logo
                  src={client.logo}
                  label={client.symbol ? undefined : client.name}
                />
              )}
              {(!client.logo || client.symbol) && (
                <span className="text-lg font-semibold tracking-[-0.02em] whitespace-nowrap">
                  {client.name}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/**
 * Draws one of our SVGs from /public/clients, read at build time. Only its viewBox and
 * <path> shapes are used (export logos with text and strokes outlined), rendered as React
 * elements, so a file can't inject markup or scripts. Size and colour come from here.
 * With no label it's decorative: the name is shown beside it.
 */
function Logo({ src, label }: { src: string; label?: string }) {
  const file = readFileSync(join(process.cwd(), "public", src), "utf8");
  const viewBox = file.match(/viewBox="([^"]+)"/)?.[1];
  const paths = [...file.matchAll(/<path\b[^>]*?\sd="([^"]+)"[^>]*>/g)].map(
    ([tag, d]) => ({
      d,
      evenOdd: /fill-rule="evenodd"/.test(tag),
    }),
  );
  const [, , width = 1, height = 1] = viewBox?.split(/\s+/).map(Number) ?? [];

  return (
    <svg
      viewBox={viewBox}
      fill="currentColor"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      // Symbols sit a little smaller than wordmarks so the two read at the same weight.
      className={width / height > 1.5 ? "h-7 w-auto" : "h-6 w-auto shrink-0"}
    >
      {paths.map((path, i) => (
        <path
          key={i}
          d={path.d}
          fillRule={path.evenOdd ? "evenodd" : undefined}
        />
      ))}
    </svg>
  );
}
