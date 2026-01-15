import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import HeroBanner from "@/components/ui/heroBanner";
import Breadcrumb from "@/components/ui/breadcrumb";
import { BookOpen, User, TrendingUp } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "خواطر ونسيمات - مركز همم",
  description: "قراءات ومقالات متنوعة من مركز همم",
};

export default function KhawaterPage() {
  const categories = [
    {
      title: "تربويات",
      href: "/khawater/educational",
      icon: BookOpen,
      description: "مقالات ومواضيع تربوية هادفة لتنشئة جيل واعد",
      color: "text-blue-500",
      bgColor: "bg-blue-50",
    },
    {
      title: "قائد النهضة",
      href: "/khawater/leader",
      icon: User,
      description: "صفات ومهارات القائد الناجح وصناعة التأثير",
      color: "text-purple-500",
      bgColor: "bg-purple-50",
    },
    {
      title: "على درب النجاح",
      href: "/khawater/success",
      icon: TrendingUp,
      description: "خطوات عملية وقصص ملهمة في طريق النجاح والتميز",
      color: "text-green-500",
      bgColor: "bg-green-50",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <HeroBanner
        title="نسيميات وخواطر"
        subtitle="مساحة للفكر والمعرفة والتطوير الذاتي"
      />

      <Breadcrumb
        items={[
          { label: "الصفحة الرئيسية", path: "/" },
          { label: "نسيميات وخواطر", path: "/khawater" },
        ]}
      />

      <section className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category) => (
            <Link key={category.title} href={category.href}>
              <Card className="h-full hover:shadow-xl transition-all duration-300 border-none shadow-md group cursor-pointer overflow-hidden pt-0">
                <CardHeader
                  className={`${category.bgColor} p-8 text-center transition-colors group-hover:opacity-90`}
                >
                  <div
                    className={`mx-auto w-16 h-16 rounded-full bg-white flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 transition-transform duration-300`}
                  >
                    <category.icon className={`w-8 h-8 ${category.color}`} />
                  </div>
                  <CardTitle className="text-2xl font-bold text-gray-800">
                    {category.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8 text-center">
                  <p className="text-muted-foreground leading-relaxed text-lg">
                    {category.description}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
