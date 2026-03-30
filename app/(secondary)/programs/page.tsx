import Breadcrumb from "@/components/ui/breadcrumb";
import HeroBanner from "@/components/ui/heroBanner";
import { type AnnualProgramsProps } from "@/types/annual";
import ProgramsList from "@/components/ProgramsList";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "البرامج - مركز همم",
  description: "تصفح البرامج والمخيمات المتاحة في مركز همم",
};

export default async function AnuualProgramsPage() {
  const NEXT_URL = process.env.NEXT_PUBLIC_API;
  const data = await fetch(`${NEXT_URL}/api/guest/activites/programs`, {
    headers: {
      "Content-Type": "application/json",
    },
    cache: "no-store",
  });
  const programs: AnnualProgramsProps = await data.json();

  return (
    <>
      <HeroBanner
        title="برامجنا السنوية"
        subtitle="برامج متنوعة على مدار العام لتطوير مهارات الشباب"
      />
      <Breadcrumb
        items={[
          { label: "الصفحة الرئيسية", path: "/" },
          { label: "البرامج", path: "/programs" },
        ]}
      />
      <section className="py-10">
        <div className="container mx-auto px-4">
          <ProgramsList initialPrograms={programs} />
        </div>
      </section>
    </>
  );
}
