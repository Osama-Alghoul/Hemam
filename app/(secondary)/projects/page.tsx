import Breadcrumbs from "@/components/ui/breadcrumb";
import EditableHeroBanner from "@/components/editable/editable-hero-banner";
import { ImageCardWithModal } from "@/components/ui/imageCardWithModal";
import { type ProjectsProps } from "@/types/projects";
import { Metadata } from "next";
import { AdminShortcut } from "@/components/editable/admin-shortcut";

export const metadata: Metadata = {
  title: "المشاريع - مركز همم",
  description: "تعرف على مشاريع مركز همم",
};

export default async function ProjectsPage() {
  const BASE_URL = process.env.BASE_API_URL;
  const projects = await fetch(`${BASE_URL}/api/v1/projects`, {
    cache: "no-store",
  });
  const projectsData: ProjectsProps = await projects.json();

  return (
    <>
      <AdminShortcut href="/admin/projects" label="إدارة المشاريع في لوحة التحكم" />
      <EditableHeroBanner
        k="projects"
        title="المشاريع"
        subtitle="مشاريع نوعية تستهدف شرائح مختلفة من المجتمع"
      />
      <Breadcrumbs
        items={[
          { label: "الصفحة الرئيسية", path: "/" },
          { label: "المشاريع", path: "/projects" },
        ]}
      />
      <section className="min-h-screen bg-background p-8">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projectsData.data.map((project, index) => (
              <ImageCardWithModal
                key={index}
                {...project}
                href={`/projects/${project.id}`}
                ShowModal={false}
                priority={index < 2}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
