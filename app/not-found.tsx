import Footer from "@/components/footer";
import { SiteNavbar } from "@/components/site-navbar";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <SiteNavbar />
      <div className="flex justify-center py-10">
        <div className="flex flex-col gap-8 justify-center items-center">
          <h1 className="text-primary md:text-5xl text-3xl">
            الصفحة غير موجودة 404
          </h1>
          <Link href="/" className="w-fit">
            <Button>عودة للصفحة الرئيسية</Button>
          </Link>
        </div>
      </div>
      <Footer />
    </>
  );
}
