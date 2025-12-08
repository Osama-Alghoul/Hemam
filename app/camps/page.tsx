import Breadcrumb from "@/components/ui/breadcrumb";
import HeroBanner from "@/components/ui/heroBanner";
import OpenCamp from "@/components/camps/openCamp";
import ClosedCamp from "@/components/camps/closedCamp";
import { type CampsApiResponse } from "@/types/Camps";

export default async function CampsPage() {
  const NEXT_URL = process.env.NEXT_PUBLIC_API;
    const data = await fetch(`${NEXT_URL}/api/guest/activites/camps`, {
        headers: {
          "Content-Type": "application/json",
        },
        cache: "force-cache",
      });
    const camps: CampsApiResponse = await data.json();
  return (
    <>
      <HeroBanner
        title="مخيمات همم"
        subtitle="مخيمات تدريبية وترفيهية متميزة للشباب"
      />
      <Breadcrumb
        items={[
          { label: "الصفحة الرئيسية", path: "/" },
          { label: "المخيمات", path: "/camps" },
        ]}
      />
      {/* Open Camps */}
      <section className="pt-10">
        <div className="container mx-auto px-4">
          <h2 className="md:text-4xl text-2xl font-bold mb-12">
            المخيمات المفتوحة للتسجيل
          </h2>
          <div className="grid grid-cols-1 gap-8">
            {camps.open.map((camp) => (
              <OpenCamp {...camp} key={camp.id} />
            ))}
          </div>
        </div>
      </section>

      {/* Closed Camps */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-12">المخيمات المغلقة</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {camps.closed.map((camp) => (
              <ClosedCamp {...camp} key={camp.id} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
