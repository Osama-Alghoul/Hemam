import Breadcrumb from "@/components/ui/breadcrumb";
import { Card, CardContent } from "@/components/ui/card";
import HeroBanner from "@/components/ui/heroBanner";
import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function AnuualProgramsPage() {
  const programs = [
    {
      title: "رواحل المجد",
      description:
        "رواحل المجد هي رحلة روحانية لأداء مناسك العمرة مع ثلة مباركة من الطلاب والطالبات الذين يريدون تربية قلوبهم وتزكية نفوسهم , والتي تضمنت الكثير من المجاس العلمية ومن تعلم حديث رسول الله ﷺ .رواحل المجد = مَركبٌ في رحلة القلب مع الخالق ❤",
      image: "/projects/Almagd.jpg",
      href: "/programs/annual/majd",
    },
    {
      title: "مسابقة قبس",
      description:
        "تهــدف المســابقة إلى حفــِظ جمــعٍ مــن أحاديــثٍ النبي القــصيرة كمــا فَهمهــا والعمــل بهــا، ونشر السنــة النبويــة في أوســاط الشبــاب والعــائلات.شارك في المسابقة 400 مشارك ومشاركة من فئة(6-22 عام )+فئة الأمهات",
      image: "/projects/kabas.jpeg",
      href: "/programs/annual/kabas",
    },
    {
      title: "ملتقى نماء",
      description: "ينطلق ملتقى نماء من كل سنة في فترة الشتاء للأعمار 18-35 ❤",
      image: "/projects/OurProjects.jpeg",
      href: "/programs/annual/namaa",
    },
    {
      title: "أكاديمية الصفوة",
      description: "مسيرة شبابية فاعلة وبيئة حاضنة في بناء الشباب والشابات",
      image: "/projects/Safwa.jpg",
      href: "/programs/annual/safwa",
    },
  ];
  return (
    <>
      <HeroBanner
        title="برامجنا السنوية"
        subtitle="برامج متنوعة على مدار العام لتطوير مهارات الشباب"
      />
      <Breadcrumb
        items={[
          { label: "الصفحة الرئيسية", path: "/" },
          { label: "البرامج", path: "/programs" },
          { label: "برامجنا السنوية", path: "/programs/anuual" },
        ]}
      />
      <section>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {programs.map((program, index) => (
              <Link key={index} href={program.href}>
                <Card className="h-full hover:shadow-xl transition-shadow rounded-3xl overflow-hidden group ">
                  <div className="aspect-4/3 bg-linear-to-br from-accent/20 to-primary/20 overflow-hidden">
                    <Image
                      src={program.image || "/placeholder.svg"}
                      alt={program.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      width={500}
                      height={500}
                    />
                  </div>
                  <CardContent className="p-8 flex flex-col justify-between flex-1">
                    <div>
                      <h2 className="text-2xl font-bold mb-3">
                        {program.title}
                      </h2>
                      <p className="text-muted-foreground mb-4 leading-relaxed">
                        {program.description}
                      </p>
                    </div>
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
