import {
  Home,
  Compass,
  BookOpen,
  Heart,
  User,
  CheckCircle2,
  NotebookPen,
  Map,
  Settings,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

export const MOBILE_NAV: NavItem[] = [
  { href: "/", label: "Home", icon: Home },
  { href: "/explore", label: "Explore", icon: Compass },
  { href: "/learn", label: "Learn", icon: BookOpen },
  { href: "/favorites", label: "Favorites", icon: Heart },
  { href: "/profile", label: "Profile", icon: User },
];

export const DESKTOP_NAV: NavItem[] = [
  { href: "/", label: "Home", icon: Home },
  { href: "/explore", label: "Explore Phrases", icon: Compass },
  { href: "/learn", label: "Learn", icon: BookOpen },
  { href: "/favorites", label: "Favorites", icon: Heart },
  { href: "/completed", label: "Completed", icon: CheckCircle2 },
  { href: "/notes", label: "Notes", icon: NotebookPen },
  { href: "/roadmap", label: "Roadmap", icon: Map },
  { href: "/profile", label: "Profile", icon: User },
  { href: "/settings", label: "Settings", icon: Settings },
];
