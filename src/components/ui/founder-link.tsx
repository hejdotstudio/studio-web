import { site } from "@/content/site";
import { cn } from "@/lib/cn";

/** Copy with "#" standing for the founder's name, which links to their own site. */
export function WithFounder({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const [before, after = ""] = text.split("#");
  return (
    <>
      {before}
      <a
        href={site.founder.url}
        target="_blank"
        rel="noreferrer"
        className={cn(
          "underline decoration-current/30 decoration-1 underline-offset-[0.15em] transition-colors duration-200 hover:text-ink hover:decoration-current",
          className,
        )}
      >
        {site.founder.name}
      </a>
      {after}
    </>
  );
}
