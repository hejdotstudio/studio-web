import type { ComponentType, SVGProps } from "react";
import {
  AppWindow as LucideAppWindow,
  ArrowLeft as LucideArrowLeft,
  ArrowRight as LucideArrowRight,
  ArrowUpRight as LucideArrowUpRight,
  BadgeCheck,
  Building2,
  ChartLine,
  Check as LucideCheck,
  ChevronDown,
  ChevronUp,
  Clock as LucideClock,
  Copy as LucideCopy,
  CornerDownLeft,
  CreditCard as LucideCreditCard,
  Globe as LucideGlobe,
  Hand as LucideHand,
  KeyRound,
  Magnet as LucideMagnet,
  Mail as LucideMail,
  Phone as LucidePhone,
  MapPin as LucideMapPin,
  MessageCircle,
  MessagesSquare,
  PackageCheck,
  PenTool,
  ScanSearch,
  ShieldCheck,
  ShoppingBag as LucideShoppingBag,
  Sparkles as LucideSparkles,
  SquarePen,
  Timer as LucideTimer,
  TrendingUp as LucideTrendingUp,
  User as LucideUser,
  Users as LucideUsers,
  type LucideProps,
} from "lucide-react";

// The site's icons: Lucide line icons at a slightly finer stroke. Import icons from here,
// never from lucide-react directly, so the set and its stroke stay consistent.

type IconProps = SVGProps<SVGSVGElement>;
export type Icon = ComponentType<IconProps>;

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
export const CreditCard = icon("CreditCard", LucideCreditCard);
export const User = icon("User", LucideUser);
export const Building = icon("Building", Building2);
export const Globe = icon("Globe", LucideGlobe);
export const MapPin = icon("MapPin", LucideMapPin);
export const Chat = icon("Chat", MessageCircle);
export const Window = icon("Window", LucideAppWindow);
export const Bag = icon("Bag", LucideShoppingBag);
export const Trending = icon("Trending", LucideTrendingUp);
export const Talk = icon("Talk", MessagesSquare);
export const Badge = icon("Badge", BadgeCheck);
export const Key = icon("Key", KeyRound);
export const Users = icon("Users", LucideUsers);
export const Chart = icon("Chart", ChartLine);
export const Shield = icon("Shield", ShieldCheck);
export const Package = icon("Package", PackageCheck);
export const Timer = icon("Timer", LucideTimer);
export const Edit = icon("Edit", SquarePen);
export const ArrowUpRight = icon("ArrowUpRight", LucideArrowUpRight);
export const Magnet = icon("Magnet", LucideMagnet);
export const Sparkles = icon("Sparkles", LucideSparkles);
export const Pen = icon("Pen", PenTool);
export const Clock = icon("Clock", LucideClock);
export const Audit = icon("Audit", ScanSearch);
export const Hand = icon("Hand", LucideHand);
