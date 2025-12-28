import ProjectDetails from "@/components/project/ProjectDetails";
import Breadcrumb from "@/components/ui/breadcrumb";

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API}/api/v1/projects/${id}`,
      { cache: "no-store" } // or force-cache if static
    );

    if (!res.ok) {
      if (res.status === 404) return <div>لا يوجد مشروع بهذا الرقم</div>;
    }

    const json = await res.json();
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
