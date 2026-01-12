import Image from "next/image";
import Link from "next/link";

export default function WhatsAppBtn() {
  return (
    <Link
      href="https://wa.me/972524809090"
      target="_blank"
      className="fixed bottom-4 right-4 z-50 p-2 bg-green-600 rounded-full animate-bounce"
    >
      <Image src="/whatsapp.svg" alt="WhatsApp" width={40} height={40} />
    </Link>
  );
}
