import Image from "next/image";

/**
 * A phone with a website on it. `scroll` makes a full-length capture travel up the screen
 * while the phone crosses the viewport (CSS only; still where scroll-driven animations
 * aren't supported or motion is reduced, showing the top of the page).
 */
export function Phone({
  src,
  width,
  height,
  alt,
  scroll = false,
  className,
  sizes = "(min-width: 800px) 300px, 60vw",
}: {
  src: string;
  width: number;
  height: number;
  alt: string;
  scroll?: boolean;
  className?: string;
  sizes?: string;
}) {
  return (
    <figure
      className={["phone", scroll && "phone-scroll", className]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="phone-screen">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
        />
      </div>
    </figure>
  );
}
