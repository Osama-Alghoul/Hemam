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
  const API_URL = process.env.BASE_API_URL || process.env.NEXT_PUBLIC_API || "";
  let programs: AnnualProgramsProps = { data: [] };

  try {
    const data = await fetch(`${API_URL}/api/guest/activites/programs`, {
      headers: {
        "Content-Type": "application/json",
      },
      cache: "no-store",
    });

    if (data.ok) {
      programs = await data.json();
    }
  } catch (error) {
    console.error("Error fetching programs:", error);
  }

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
