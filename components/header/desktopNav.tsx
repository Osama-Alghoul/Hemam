import Link from "next/link";

export default function DesktopNav({
  navItems,
}: {
  navItems: { href: string; label: string }[];
}) {
  return (
    <div className="hidden lg:flex items-center gap-8">
      {navItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="text-foreground hover:text-primary transition-colors font-medium"
        >
          {item.label}
        </Link>
      ))}
    </div>
  );
}
