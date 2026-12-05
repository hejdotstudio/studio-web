import type { ComponentType, SVGProps } from "react";
import {
  AppWindow as LucideAppWindow,
  ArrowLeft as LucideArrowLeft,
  ArrowRight as LucideArrowRight,
  ArrowUpRight as LucideArrowUpRight,
  Building2,
  ChartLine,
  Check as LucideCheck,
  ChevronDown,
  Copy as LucideCopy,
  CreditCard as LucideCreditCard,
  Globe as LucideGlobe,
  KeyRound,
  Layers as LucideLayers,
  Mail as LucideMail,
  MessageCircle,
  ShoppingBag as LucideShoppingBag,
  Tag as LucideTag,
  TrendingUp as LucideTrendingUp,
  User as LucideUser,
  Zap as LucideZap,
  Search as LucideSearch,
  type LucideProps,
} from "lucide-react";

// The site's icons: Lucide line icons at a slightly finer stroke. Import icons from here,
// never from lucide-react directly, so the set and its stroke stay consistent.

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
export const ArrowUpRight = icon("ArrowUpRight", LucideArrowUpRight);
export const CaretDown = icon("CaretDown", ChevronDown);
export const Check = icon("Check", LucideCheck);
export const Mail = icon("Mail", LucideMail);
export const Copy = icon("Copy", LucideCopy);
export const CreditCard = icon("CreditCard", LucideCreditCard);
export const User = icon("User", LucideUser);
export const Building = icon("Building", Building2);
export const Globe = icon("Globe", LucideGlobe);
export const Chat = icon("Chat", MessageCircle);
export const Chart = icon("Chart", ChartLine);
export const Tag = icon("Tag", LucideTag);
export const Layers = icon("Layers", LucideLayers);
export const Key = icon("Key", KeyRound);
export const Window = icon("Window", LucideAppWindow);
export const Bag = icon("Bag", LucideShoppingBag);
export const Trending = icon("Trending", LucideTrendingUp);
export const Zap = icon("Zap", LucideZap);
export const Search = icon("Search", LucideSearch);
