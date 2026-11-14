import Image from "next/image";
import Link from "next/link";
import { brand } from "@/content/brand";
import { cn } from "@/lib/cn";

type Tone = "cobalt" | "paper";

type ImageProps = { tone?: Tone; className?: string; eager?: boolean };

export function Wordmark({ tone = "cobalt", className, eager }: ImageProps) {
  return (
    <Image
      src={brand.wordmark[tone]}
      alt=""
      width={brand.wordmark.width}
      height={brand.wordmark.height}
      unoptimized
      loading={eager ? "eager" : "lazy"}
      className={cn("h-auto select-none", className)}
    />
  );
}

export function Symbol({ tone = "cobalt", className, eager }: ImageProps) {
  return (
    <Image
      src={brand.symbol[tone]}
      alt=""
      width={brand.symbol.width}
      height={brand.symbol.height}
      unoptimized
      loading={eager ? "eager" : "lazy"}
      className={cn("h-auto select-none", className)}
    />
  );
}

type LogoProps = {
  tone?: Tone;
  className?: string;
  href: string;
  label: string;
};

export function Logo({ tone = "cobalt", className, href, label }: LogoProps) {
  return (
    <Link
      href={href}
      aria-label={label}
      className={cn("inline-flex shrink-0 rounded-sm py-1", className)}
    >
      {/* The pixel symbol (24 × 15 pixels) at 2px a pixel; the footer carries the name. */}
      <Symbol tone={tone} eager className="w-12" />
    </Link>
  );
}
