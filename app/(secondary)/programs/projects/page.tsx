import Breadcrumbs from "@/components/ui/breadcrumb";
import HeroBanner from "@/components/ui/heroBanner";
import { ImageCardWithModal } from "@/components/ui/imageCardWithModal";
import { type ProjectsProps } from "@/types/projects";

export default async function ProjectsPage() {
  const BASE_URL = process.env.BASE_API_URL;
  const projects = await fetch(`${BASE_URL}/api/v1/projects`, {
    cache: "no-store",
  });
  const projectsData: ProjectsProps = await projects.json();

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
          { label: "المشاريع", path: "/programs/projects" },
        ]}
      />
      <section className="min-h-screen bg-background p-8">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projectsData.data.map((project) => (
              <ImageCardWithModal
                key={project.title}
                {...project}
                href={`/programs/projects/${project.id}`}
                ShowModal={false}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
