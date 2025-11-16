import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function annualProgramPage() {
  return (
    <>
      <h1 className="bg-gray-400 w-full text-center h-[400px] flex justify-center items-center">
        الصور او التفاصيل
      </h1>
      <br />
      <a href="https://wa.me/972524809090" target="_blank">
        <Button className="bg-green-400">
          <Image src="/whatsapp.svg" alt="whatsapp" width={30} height={30} />
          للتسجيل عبر الواتس اب
        </Button>
      </a>
    </>
  );
}
