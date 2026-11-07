import type { LinkValue } from "../editable/values";

// Shared by the client Navbar and the server SiteNavbar (so no "use client").

export type NavItem = {
  href: string;
  label: string;
  /** Content key when the item is editable (see SiteNavbar). */
  k?: string;
  /** The built-in default, for restoring it in the editor. */
  fallback?: LinkValue;
  hasSaved?: boolean;
};

export const DEFAULT_NAV_ITEMS: (NavItem & { k: string })[] = [
  { k: "nav.home", href: "/", label: "الرئيسية" },
  { k: "nav.programs", href: "/programs", label: "الأنشطة" },
  { k: "nav.projects", href: "/projects", label: "أرشيف المشاريع" },
  { k: "nav.khawater", href: "/khawater", label: "نسيميات وخواطر" },
  { k: "nav.reviews", href: "/reviews", label: "التقييمات" },
  { k: "nav.join", href: "/join", label: "انضم لنا" },
  { k: "nav.donate", href: "/donate", label: "التبرع" },
  { k: "nav.expert", href: "/expert", label: "استشارة خبير" },
  { k: "nav.contact", href: "/contact", label: "تواصل معنا" },
];
