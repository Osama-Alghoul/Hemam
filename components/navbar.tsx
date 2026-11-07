"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import Logo from "./ui/logo";
import DesktopNav from "./header/desktopNav";
import MobileNav from "./header/mobileNavigation";
import SearchBar from "./header/searchBar";
import { DEFAULT_NAV_ITEMS, type NavItem } from "./header/nav-items";

/**
 * The site header. Server pages render it through SiteNavbar (saved labels,
 * links and logo); the client error page renders it directly with defaults.
 */
export function Navbar({
  items,
  logo,
}: {
  items?: NavItem[];
  logo?: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const navItems = items ?? DEFAULT_NAV_ITEMS.map(({ k: _k, ...item }) => item);

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <div className="flex gap-4 items-center">
            {logo ?? <Logo />}
            <SearchBar />
          </div>
          <DesktopNav navItems={navItems} />

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="xl:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? (
              <X className="h-6 w-6" aria-label="Close Menu" />
            ) : (
              <Menu className="h-6 w-6" aria-label="Menu" />
            )}
          </Button>
        </div>

        {isOpen && <MobileNav navItems={navItems} setIsOpen={setIsOpen} />}
      </div>
    </nav>
  );
}
