import { use } from "react";
import Breadcrumbs from "@/components/ui/breadcrumb";
import HeroBanner from "@/components/ui/heroBanner";
import { ImageCardWithModal } from "@/components/ui/imageCardWithModal";
import { camps } from "@/public/content/projects";

export default function CampDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  return (
    <>
      <HeroBanner
        title="المشاريع"
        subtitle="مشاريع نوعية تستهدف شرائح مختلفة من المجتمع"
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
            {camps.map((project) => (
              <ImageCardWithModal key={project.title} {...project} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
