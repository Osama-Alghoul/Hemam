import Link from "next/link";
import { Button } from "../ui/button";
import { ArrowLeft } from "lucide-react";
import { ImageCardWithModal } from "../ui/imageCardWithModal";
import { ProjectsProps } from "@/types/projects";

export default async function ProjectsSlider() {
  const NEXT_URL = process.env.NEXT_PUBLIC_API;
  const res = await fetch(`${NEXT_URL}/api/guest/homepage/projects`);
  const projects : ProjectsProps = await res.json();
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12">مشاريعنا</h2>
        <Link href="/programs/projects" className="flex justify-center">
          <Button variant="link" className="text-primary">
            عرض جميع المشاريع
            <ArrowLeft className="mr-2 h-4 w-4" />
          </Button>
        </Link>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.data.map((project, index) => (
              <ImageCardWithModal {...project} key={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
