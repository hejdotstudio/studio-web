import type { ComponentType, SVGProps } from "react";
import {
  ArrowLeft as LucideArrowLeft,
  ArrowRight as LucideArrowRight,
  ArrowUpRight as LucideArrowUpRight,
  AppWindow,
  Check as LucideCheck,
  ChevronDown,
  Infinity as LucideInfinity,
  Info as LucideInfo,
  Menu as LucideMenu,
  PenTool,
  Pause as LucidePause,
  Play as LucidePlay,
  Plus as LucidePlus,
  Sparkles as LucideSparkles,
  TriangleAlert,
  X,
  type LucideProps,
} from "lucide-react";

// The site's icons: Lucide, the line set coss ui is drawn with, at a slightly finer stroke
// (1.75) to sit with Geist. Import icons from here, never from lucide-react directly, so
// the set and its stroke stay consistent.

// `weight` is accepted (and ignored) so call sites can stay icon-library agnostic.
type IconProps = SVGProps<SVGSVGElement> & { weight?: string };

function icon(name: string, Glyph: ComponentType<LucideProps>) {
  function Icon(iconProps: IconProps) {
    const props = { ...iconProps };
    delete props.weight;
    return <Glyph size="1em" strokeWidth={1.75} {...(props as LucideProps)} />;
  }
  Icon.displayName = name;
  return Icon;
}

export const ArrowRight = icon("ArrowRight", LucideArrowRight);
export const ArrowLeft = icon("ArrowLeft", LucideArrowLeft);
export const ArrowUpRight = icon("ArrowUpRight", LucideArrowUpRight);
export const Play = icon("Play", LucidePlay);
export const Pause = icon("Pause", LucidePause);
export const CaretDown = icon("CaretDown", ChevronDown);
export const Check = icon("Check", LucideCheck);
export const Close = icon("Close", X);
export const Menu = icon("Menu", LucideMenu);
export const Plus = icon("Plus", LucidePlus);
export const Info = icon("Info", LucideInfo);
export const Warning = icon("Warning", TriangleAlert);
export const Pen = icon("Pen", PenTool);
export const Window = icon("Window", AppWindow);
export const Sparkles = icon("Sparkles", LucideSparkles);
export const Infinity = icon("Infinity", LucideInfinity);
