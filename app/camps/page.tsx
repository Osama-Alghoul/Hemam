import Breadcrumb from "@/components/ui/breadcrumb";
import HeroBanner from "@/components/ui/heroBanner";
import OpenCamp from "@/components/camps/openCamp";
import ClosedCamp from "@/components/camps/closedCamp";

export default function CampsPage() {
  const openCamps = [
    {
      id: 1,
      title: "برنامج صيف 2025مـ - 1446هـ",
      description: "مخيم تدريبي لتطوير مهارات القيادة والتخطيط",
      date: "2025-05-15T09:13:50.000Z",
      location: "فلسطين - تركيا",
      capacity: 50,
      image: "/camps/main-camp3.jpeg",
    },
  ];

  const closedCamps = [
    {
      id: 3,
      title: "برنامج صيف 2023مـ - 1444هـ",
      description: "مخيم صيفي شامل للشباب",
      date: "2023-01-15T09:13:50.000Z",
      image: "/camps/main-camp1.jpeg",
      location: "فلسطين - القدس",
      capacity: 40,
    },
    {
      id: 2,
      title: "برنامج صيف 2024مـ - 1445هـ",
      description: "مخيم لتنمية مهارات التفكير الإبداعي",
      date: "2024-01-15T09:13:50.000Z",
      location: "جدة",
      capacity: 40,
      image: "/camps/main-camp2.jpeg",
    },
  ];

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
            {openCamps.map((camp) => (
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
            {closedCamps.map((camp) => (
              <ClosedCamp {...camp} key={camp.id} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
