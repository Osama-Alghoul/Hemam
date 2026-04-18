"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import Logo from "./ui/logo";
import DesktopNav from "./header/desktopNav";
import MobileNav from "./header/mobileNavigation";
import SearchBar from "./header/searchBar";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { href: "/", label: "الرئيسية" },
    { href: "/programs", label: "الأنشطة" },
    { href: "/projects", label: "أرشيف المشاريع" },
    { href: "/khawater", label: "نسيميات وخواطر" },
    { href: "/reviews", label: "التقييمات" },
    { href: "/join", label: "انضم لنا" },
    { href: "/donate", label: "التبرع" },
    { href: "/expert", label: "استشارة خبير" },
    { href: "/contact", label: "تواصل معنا" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <div className="flex gap-4 items-center">
            <Logo />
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
              <X className="h-6 w-6" />
            ) : (
              <button aria-label="Menu">
                <Menu className="h-6 w-6" />
              </button>
            )}
          </Button>
        </div>

        {isOpen && <MobileNav navItems={navItems} setIsOpen={setIsOpen} />}
      </div>
    </nav>
  );
}
