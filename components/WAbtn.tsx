import Image from "next/image";
import { EditableLink } from "@/components/editable/editable-link";

export default function WhatsAppBtn() {
  return (
    <EditableLink
      k="site.whatsapp"
      href="https://wa.me/972524809090"
      hideLabel
      ariaLabel="WhatsApp"
      className="fixed bottom-4 right-4 z-50 p-2 bg-green-600 rounded-full animate-bounce"
    >
      <Image src="/whatsapp.svg" alt="WhatsApp" width={40} height={40} />
    </EditableLink>
  );
}
