import Link from "next/link";
import { EditableLinkClient } from "../editable/editable-link-client";
import type { NavItem } from "./nav-items";

const linkClass =
  "text-foreground hover:text-primary transition-colors font-medium text-[15px]";

export default function DesktopNav({ navItems }: { navItems: NavItem[] }) {
  return (
    <div className="hidden xl:flex items-center gap-8">
      {navItems.map((item) =>
        item.k ? (
          <EditableLinkClient
            key={item.k}
            k={item.k}
            value={{ label: item.label, url: item.href }}
            fallback={item.fallback ?? { label: item.label, url: item.href }}
            hasSaved={item.hasSaved ?? false}
            className={linkClass}
          />
        ) : (
          <Link key={item.href} href={item.href} className={linkClass}>
            {item.label}
          </Link>
        ),
      )}
    </div>
  );
}
