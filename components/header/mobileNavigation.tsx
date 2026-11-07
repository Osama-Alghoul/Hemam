import Link from "next/link";
import { EditableLinkClient } from "../editable/editable-link-client";
import type { NavItem } from "./nav-items";

const linkClass =
  "text-foreground hover:text-primary transition-colors font-medium py-2";

export default function MobileNav({
  navItems,
  setIsOpen,
}: {
  navItems: NavItem[];
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  return (
    <div className="xl:hidden py-4 border-t border-border">
      <div className="flex flex-col gap-4">
        {navItems.map((item) =>
          item.k ? (
            <EditableLinkClient
              key={item.k}
              k={item.k}
              value={{ label: item.label, url: item.href }}
              fallback={item.fallback ?? { label: item.label, url: item.href }}
              hasSaved={item.hasSaved ?? false}
              className={linkClass}
              onClick={() => setIsOpen(false)}
            />
          ) : (
            <Link
              key={item.href}
              href={item.href}
              className={linkClass}
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </Link>
          ),
        )}
      </div>
    </div>
  );
}
