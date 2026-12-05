import Image from "next/image";

type ShotProps = {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** Shown in the frame's address bar. */
  url: string;
  sizes: string;
  /** Crop to this ratio (e.g. "16 / 9"); the top of the page stays in view. */
  ratio?: string;
  priority?: boolean;
};

/** A screenshot in a quiet browser frame. */
export function Shot({
  src,
  width,
  height,
  alt,
  url,
  sizes,
  ratio,
  priority,
}: ShotProps) {
  return (
    <span className="win">
      <span className="chrome" aria-hidden>
        <span className="dots">
          <span />
          <span />
          <span />
        </span>
        <span className="url">{url}</span>
        <span className="end" />
      </span>
      <Image
        src={src}
        width={width}
        height={height}
        alt={alt}
        sizes={sizes}
        priority={priority}
        style={ratio ? { aspectRatio: ratio } : undefined}
      />
    </span>
  );
}
