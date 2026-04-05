import Link from "next/link";

export default function DesktopNav({
  navItems,
}: {
  navItems: { href: string; label: string }[];
}) {
  return (
    <div className="hidden xl:flex items-center gap-8">
      {navItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="text-foreground hover:text-primary transition-colors font-medium text-[15px]"
        >
          {item.label}
        </Link>
      ))}
    </div>
  );
}
