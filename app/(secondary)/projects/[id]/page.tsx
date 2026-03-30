import ProjectDetails from "@/components/project/ProjectDetails";
import Breadcrumb from "@/components/ui/breadcrumb";

import { Metadata } from "next";

async function getProject(id: string) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API}/api/v1/projects/${id}`,
    { cache: "no-store" }
  );

  if (!res.ok) {
    return null;
  }
  return res.json();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  try {
    const json = await getProject(id);
    const project = json?.data;
    if (project) {
      return {
        title: `${project.title} - مركز همم`,
        description: project.description,
      };
    }
  } catch (error) {}
  return {
    title: "المشروع - مركز همم",
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  try {
    const json = await getProject(id);

    if (!json) return <div>لا يوجد مشروع بهذا الرقم</div>;

    const project = json.data;

    if (!project) return <div>لا يوجد مشروع بهذا الرقم</div>;

    return (
      <div className="container mx-auto py-10 px-4">
        <Breadcrumb
          items={[
            { label: "الصفحة الرئيسية", path: "/" },
            { label: "الأنشطة", path: "/programs" },
            { label: "المشاريع", path: "/programs/projects" },
            { label: project.title, path: `/programs/projects/${id}` },
          ]}
        />
        <div className="max-w-4xl mx-auto mt-8">
          <ProjectDetails
            title={project.title}
            description={project.description}
            images={project.images}
          />
        </div>
      </div>
    );
  } catch (error) {
    console.error("Failed to fetch project", error);
    return <div>حدث خطأ أثناء جلب المشروع</div>;
  }
}
