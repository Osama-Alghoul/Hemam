import Breadcrumbs from "@/components/ui/breadcrumb";
import HeroBanner from "@/components/ui/heroBanner";
import { ImageCardWithModal } from "@/components/ui/imageCardWithModal";
import { type Camp } from "@/types/Camps";

export default async function CampDetailPage() {
  const NEXT_URL = process.env.NEXT_PUBLIC_API;
  const data = await fetch(`${NEXT_URL}/api/guest/activites/camps/open`, {
    headers: {
      "Content-Type": "application/json",
    },
    cache: "no-store",
  });
  const camps: { data: Camp[] } = await data.json();

  return (
    <>
      <HeroBanner
        title="مخيمات همم"
        subtitle="مخيمات تدريبية وترفيهية متميزة للشباب"
      />
      <Breadcrumbs
        items={[
          { label: "الصفحة الرئيسية", path: "/" },
          { label: "الأنشطة", path: "/programs" },
          { label: "المخيمات", path: "/camps" },
        ]}
      />
      <section className="min-h-screen bg-background p-8">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {camps.data.map((project) => (
              <div key={project.id}>
                <ImageCardWithModal
                  {...project}
                  ShowModal={false}
                  linkto={`/camps/open/${project.id}`}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
