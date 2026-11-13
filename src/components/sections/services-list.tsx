import type { Dictionary } from "@/i18n/dictionaries";

/** Koto-style numbered service rows. */
export function ServicesList({ services }: { services: Dictionary["services"] }) {
  return (
    <ol className="border-t border-line">
      {services.map((service, index) => (
        <li
          key={service.title}
          className="reveal grid gap-4 border-b border-line py-8 md:grid-cols-9 md:gap-x-10 md:py-10"
        >
          <div className="flex items-baseline gap-4 md:col-span-4">
            <span className="label w-8 shrink-0 text-ink-muted">{String(index + 1).padStart(2, "0")}</span>
            <h3 className="text-h3">{service.title}</h3>
          </div>
          <div className="pl-12 md:col-span-5 md:pl-0">
            <p className="max-w-[46ch] text-ink-muted">{service.description}</p>
            <ul className="label mt-5 flex flex-wrap gap-x-4 gap-y-2 text-ink">
              {service.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  );
}
