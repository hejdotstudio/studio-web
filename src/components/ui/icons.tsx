import type { ComponentType, SVGProps } from "react";
import {
  ArrowLeft as LucideArrowLeft,
  ArrowRight as LucideArrowRight,
  Check as LucideCheck,
  ChevronDown,
  ChevronUp,
  Copy as LucideCopy,
  CornerDownLeft,
  Globe as LucideGlobe,
  Mail as LucideMail,
  Phone as LucidePhone,
  type LucideProps,
} from "lucide-react";

// The site's icons: Lucide line icons at a slightly finer stroke. Import icons from here,
// never from lucide-react directly, so the set and its stroke stay consistent. To use a new
// one, wrap it below like the others.

type IconProps = SVGProps<SVGSVGElement>;

function icon(name: string, Glyph: ComponentType<LucideProps>) {
  function Icon(props: IconProps) {
    return (
      <Glyph
        size="1em"
        strokeWidth={1.75}
        aria-hidden
        {...(props as LucideProps)}
      />
    );
  }
  Icon.displayName = name;
  return Icon;
}

export const ArrowRight = icon("ArrowRight", LucideArrowRight);
export const ArrowLeft = icon("ArrowLeft", LucideArrowLeft);
export const CaretDown = icon("CaretDown", ChevronDown);
export const CaretUp = icon("CaretUp", ChevronUp);
export const Enter = icon("Enter", CornerDownLeft);
export const Check = icon("Check", LucideCheck);
export const Mail = icon("Mail", LucideMail);
export const Phone = icon("Phone", LucidePhone);
export const Copy = icon("Copy", LucideCopy);
export const Globe = icon("Globe", LucideGlobe);
