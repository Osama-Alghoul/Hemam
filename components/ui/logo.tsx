import Image from "next/image";
import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3">
      <Image
        src="/images/himam-logo.png"
        alt="همم"
        width={120}
        height={60}
        className="h-14 w-auto"
      />
    </Link>
  );
}
