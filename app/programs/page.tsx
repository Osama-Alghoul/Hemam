import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import HeroBanner from "@/components/ui/heroBanner";
import Breadcrumbs from "@/components/ui/breadcrumb";
import Image from "next/image";

export default function ProgramsPage() {
  const programs = [
    {
      title: "البرامج السنوية",
      description: "برامج متنوعة على مدار العام لتطوير مهارات الشباب",
      items: ["روافد المجد", "نماء", "أكاديمية صفوة", "مسابقة قبس"],
      image: "/projects/YearlyProgrames.jpg",
      href: "/programs/annual",
    },
    {
      title: "المشاريع",
      description: "مشاريع نوعية تستهدف شرائح مختلفة من المجتمع",
      items: ["مشاريع تعليمية", "مشاريع تطويرية", "مشاريع مجتمعية"],
      image: "/projects/OurProjects.jpeg",
      href: "/programs/projects",
    },
    {
      title: "المخيمات",
      description: "مخيمات تدريبية وترفيهية للشباب",
      items: ["مخيمات صيفية", "مخيمات شتوية", "مخيمات تخصصية"],
      image: "/images/himam-logo.png",
      href: "/camps",
    },
  ];

  return (
    <>
      <HeroBanner
        title="برامجنا"
        subtitle="برامج متنوعة ومتكاملة لبناء وتطوير الشباب"
      />
      <Breadcrumbs
        items={[
          { label: "الصفحة الرئيسية", path: "/" },
          { label: "برامجنا", path: "/programs" },
        ]}
      />

      {/* Programs Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <Link key={index} href={program.href}>
                <Card className="h-full hover:shadow-xl transition-shadow rounded-3xl overflow-hidden group">
                  <div className="aspect-4/3 bg-linear-to-br from-accent/20 to-primary/20 overflow-hidden">
                    <Image
                      src={program.image || "/placeholder.svg"}
                      alt={program.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      width={500}
                      height={500}
                    />
                  </div>
                  <CardContent className="p-8">
                    <h2 className="text-2xl font-bold mb-3">{program.title}</h2>
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {program.description}
                    </p>
                    <ul className="space-y-2 mb-6">
                      {program.items.map((item, idx) => (
                        <li
                          key={idx}
                          className="text-sm text-muted-foreground flex items-center gap-2"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="flex items-center gap-2 text-primary font-medium group-hover:gap-3 transition-all">
                      <span>عرض التفاصيل</span>
                      <ArrowLeft className="h-4 w-4" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
