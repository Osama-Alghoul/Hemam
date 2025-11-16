import Link from "next/link";

export default function Breadcrumb({ item }: { item: string }) {
  return (
    <div className="bg-muted/30 py-4">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-primary">
            الرئيسية
          </Link>
          <span>/</span>
          <span className="text-foreground">{item}</span>
        </div>
      </div>
    </div>
  );
}
