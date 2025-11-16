import Link from "next/link";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { ArrowLeft } from "lucide-react";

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
            { title: "مَشروع نقرأ لغدٍ أرحَب", image: "/projects/proj31.jpg" },
            { title: "مخيم بَصمتي القيادي", image: "/projects/proj21.jpeg" },
            { title: "درب النجاح", image: "/projects/proj11.jpeg" },
          ].map((project, index) => (
            <Card
              key={index}
              className="overflow-hidden rounded-3xl group cursor-pointer hover:shadow-xl transition-shadow"
            >
              <div className="aspect-4/3 bg-linear-to-br from-accent/20 to-primary/20 overflow-hidden">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold">{project.title}</h3>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
