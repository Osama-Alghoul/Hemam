import Breadcrumb from "@/components/ui/breadcrumb";
import HeroBanner from "@/components/ui/heroBanner";
import OpenCamp from "@/components/camps/openCamp";
import ClosedCamp from "@/components/camps/closedCamp";

export default function CampsPage() {
  const openCamps = [
    {
      id: 1,
      title: "مخيم القيادة الشبابية",
      description: 'مخيم تدريبي لتطوير مهارات القيادة والتخطيط',
      date: "2025-05-15T09:13:50.000Z",
      location: "الرياض",
      capacity: 50,
      image: "/leadership-camp.jpg",
    },
    {
      id: 2,
      title: "مخيم الإبداع والابتكار",
      description: 'مخيم لتنمية مهارات التفكير الإبداعي',
      date: "2025-02-16T09:13:50.000Z",
      location: "جدة",
      capacity: 40,
      image: "/innovation-camp.png",
    },
  ];

  const closedCamps = [
    {
      id: 3,
      title: "مخيم الصيف 2024",
      description: "مخيم صيفي شامل للشباب",
      date: "2024-7-16T09:13:50.000Z",
      image: "/summer-camp-fun.png",
    },
  ];

  return (
    <>
      <Breadcrumb item="المخيمات" />
      <HeroBanner
        title="مخيمات همم"
        subtitle="مخيمات تدريبية وترفيهية متميزة للشباب"
      />
      {/* Open Camps */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-12">
            المخيمات المفتوحة للتسجيل
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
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
