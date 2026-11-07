import {
  Award,
  BookOpen,
  Briefcase,
  Building2,
  Calendar,
  GraduationCap,
  Heart,
  Lightbulb,
  MessageSquare,
  Target,
  Trophy,
  Users,
  type LucideIcon,
} from "lucide-react";

/**
 * Icons offered for cards (homepage goal cards, statistics). Must match
 * 'icons' in hemam-backend/config/page_content.php.
 */
export const CARD_ICONS: Record<string, LucideIcon> = {
  Users,
  Building2,
  GraduationCap,
  MessageSquare,
  Briefcase,
  Trophy,
  Heart,
  Calendar,
  Lightbulb,
  Target,
  Award,
  BookOpen,
};

export const CARD_ICON_NAMES = Object.keys(CARD_ICONS);
