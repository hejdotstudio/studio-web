import Image from "next/image";

// The illustrated Ostrava cut into four layers (public/art/hero/): the ridge, the far
// panel blocks, the landmarks and the dark rooftops in front.
const LAYERS = ["0-ridge.jpg", "1-far.webp", "2-mid.webp", "3-front.webp"];

/**
 * The city as stacked layers, so it can move in depth: the hero lets the far layers lag
 * as you scroll away, the footer lets them rise into place as you arrive (styles/hero.css, styles/footer.css).
 * With a label it is one image to screen readers; without, it is decoration.
 */
export function City({
  className,
  label,
  priority = false,
}: {
  className: string;
  label?: string;
  priority?: boolean;
}) {
  return (
    <div
      className={`city ${className}`}
      {...(label
        ? { role: "img", "aria-label": label }
        : { "aria-hidden": true })}
    >
      {LAYERS.map((file, i) => (
        <Image
          key={file}
          className={`city-layer l${i}`}
          src={`/art/hero/${file}`}
          alt=""
          fill
          sizes="100vw"
          {...(priority
            ? { loading: "eager", fetchPriority: i >= 2 ? "high" : "auto" }
            : {})}
        />
      ))}
    </div>
  );
}
