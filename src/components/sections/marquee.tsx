import { Symbol } from "@/components/layout/logo";

/** A slow, endless ticker of what we do. Pauses on hover; static for reduced motion. */
export function Marquee({ label, items }: { label: string; items: string[] }) {
  const row = (hidden?: boolean) => (
    <ul aria-hidden={hidden} className="flex shrink-0 items-center">
      {items.map((item) => (
        <li key={item} className="flex items-center">
          <span className="px-6 text-[clamp(1.75rem,4vw,3.5rem)] leading-none font-medium tracking-[-0.035em] whitespace-nowrap md:px-10">
            {item}
          </span>
          <Symbol className="w-7 md:w-9" />
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-label={label} className="marquee overflow-hidden border-y border-line py-8 md:py-10">
      <div className="marquee-track flex w-max">
        {row()}
        {row(true)}
      </div>
    </section>
  );
}
