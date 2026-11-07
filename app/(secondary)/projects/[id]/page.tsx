import ProjectDetails from "@/components/project/ProjectDetails";
import Breadcrumb from "@/components/ui/breadcrumb";

import { Metadata } from "next";
import toast from "react-hot-toast";
import { AdminShortcut } from "@/components/editable/admin-shortcut";

async function getProject(id: string) {
  try {
    const API_URL =
      process.env.BASE_API_URL || process.env.NEXT_PUBLIC_API || "";
    const res = await fetch(`${API_URL}/api/v1/projects/${id}`, {
      cache: "no-store",
    });

    if (!res.ok) {
      return null;
    }
    return res.json();
  } catch (error) {
    toast.error("حدث خطأ غير متوقع.");
    return null;
  }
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
        <AdminShortcut href={`/admin/projects?edit=${id}`} label="تعديل المشروع في لوحة التحكم" />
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
    toast.error("حدث خطأ غير متوقع.");
    return <div>حدث خطأ أثناء جلب المشروع</div>;
  }
}
