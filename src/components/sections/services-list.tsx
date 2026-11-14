import type { Dictionary } from "@/i18n/dictionaries";

/** The four services as an open two-by-two grid, numbered in large cobalt figures like the process steps. */
export function ServicesList({
  services,
}: {
  services: Dictionary["services"];
}) {
  return (
    <ol className="grid gap-x-10 gap-y-16 md:grid-cols-2 md:gap-y-20">
      {services.map((service, index) => (
        <li key={service.title} className="reveal">
          <span className="font-pixel text-h2 text-cobalt tabular-nums">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-6 text-h3">{service.title}</h3>
          <p className="mt-3 max-w-[46ch] text-ink-muted">
            {service.description}
          </p>
          <ul className="label mt-5 flex flex-wrap gap-x-4 gap-y-2 text-ink">
            {service.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
