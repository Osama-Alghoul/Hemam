import Breadcrumb from "@/components/ui/breadcrumb";
import { Card, CardContent } from "@/components/ui/card";
import HeroBanner from "@/components/ui/heroBanner";
import { type AnnualProgramsProps } from "@/types/annual";
import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { getLocalizedContent } from "@/lib/utils";

export default async function AnuualProgramsPage() {
  const NEXT_URL = process.env.NEXT_PUBLIC_API;
  const data = await fetch(`${NEXT_URL}/api/guest/activites/annual`, {
    headers: {
      "Content-Type": "application/json",
    },
    cache: "no-store",
  });
  const programs: AnnualProgramsProps = await data.json();
  return (
    <>
      <HeroBanner
        title="برامجنا السنوية"
        subtitle="برامج متنوعة على مدار العام لتطوير مهارات الشباب"
      />
      <Breadcrumb
        items={[
          { label: "الصفحة الرئيسية", path: "/" },
          { label: "الأنشطة", path: "/programs" },
          { label: "برامجنا السنوية", path: "/programs/anuual" },
        ]}
      />
      <section>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-8">
            {programs.data.map((program, index) => (
              <Link key={index} href={`/programs/annual/${program.id}`}>
                <Card className="h-full hover:shadow-xl transition-shadow rounded-3xl overflow-hidden group p-0">
                  <CardContent className="flex flex-col md:flex-row items-center flex-wrap px-0 gap-8">
                    <div className="w-full md:w-48">
                      <Image
                        src={program.image || "/placeholder.svg"}
                        alt={getLocalizedContent(program.title)}
                        className="object-fill w-full group-hover:scale-110 transition-transform duration-300 rounded-sm"
                        width={200}
                        height={200}
                      />
                    </div>
                    <div className="flex flex-col justify-between flex-1 p-4 md:p-0">
                      <div>
                        <h2 className="text-2xl font-bold mb-3">
                          {getLocalizedContent(program.title)}
                        </h2>
                        <p className="text-muted-foreground mb-4 leading-relaxed">
                          {getLocalizedContent(program.description)}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 text-primary font-medium group-hover:gap-3 transition-all">
                        <span>عرض التفاصيل</span>
                        <ArrowLeft className="h-4 w-4" />
                      </div>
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
