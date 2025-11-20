import Link from "next/link";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { ArrowLeft } from "lucide-react";
import { ImageCardWithModal } from "../ui/imageCardWithModal";

export default function ProjectsSlider() {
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
          {[
            {
              title: "مَشروع نقرأ لغدٍ أرحَب",
              images: ["/projects/proj31.jpg"],
            },
            {
              title: "مخيم بَصمتي القيادي",
              images: [
                "/projects/proj21.jpeg",
                "/projects/proj22.jpeg",
                "/projects/proj23.jpeg",
                "/projects/proj24.jpeg",
              ],
            },
            {
              title: "درب النجاح",
              images: [
                "/projects/proj11.jpeg",
                "/projects/proj12.jpeg",
                "/projects/proj13.jpeg",
              ],
            },
          ].map((project, index) => (
              <ImageCardWithModal {...project} key={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
