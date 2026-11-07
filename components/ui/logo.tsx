import Image from "next/image";
import Link from "next/link";

export default function Logo({ src = "/logo.png" }: { src?: string }) {
  return (
    <Link href="/" className="flex items-center gap-3">
      <Image
        src={src}
        alt="همم"
        width={60}
        height={60}
        className="h-[60px] w-[60px] object-contain"
      />
    </Link>
  );
}
