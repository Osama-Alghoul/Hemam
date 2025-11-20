import Link from "next/link";

export default function MobileNav({
  navItems,
  isOpen,
  setIsOpen,
}: {
  navItems: { href: string; label: string }[];
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  return (
    <div className="md:hidden py-4 border-t border-border">
      <div className="flex flex-col gap-4">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="text-foreground hover:text-primary transition-colors font-medium py-2"
            onClick={() => setIsOpen(false)}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
