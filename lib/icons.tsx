import {
  ArrowRightLeft,
  BadgeCheck,
  Briefcase,
  Building2,
  Car,
  Compass,
  Headset,
  Map,
  Navigation,
  Plane,
  Receipt,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  ArrowRightLeft,
  RefreshCw,
  Plane,
  Briefcase,
  Map,
  Building2,
  Compass,
  Sparkles,
  Headset,
  BadgeCheck,
  Receipt,
  Navigation,
  Car,
  ShieldCheck,
};

export function getIcon(name: string): LucideIcon {
  return iconMap[name] ?? Car;
}
