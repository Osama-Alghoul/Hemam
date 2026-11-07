import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import EditableHeroBanner from "@/components/editable/editable-hero-banner";
import Breadcrumb from "@/components/ui/breadcrumb";
import { BookOpen, User, TrendingUp, Lightbulb } from "lucide-react";
import { Metadata } from "next";
import { getKhawatirCategories } from "@/lib/api";
import { KhaterCategory } from "@/types/khawatir";
import { AdminShortcut } from "@/components/editable/admin-shortcut";

export const metadata: Metadata = {
  title: "خواطر ونسيمات - مركز همم",
  description: "قراءات ومقالات متنوعة من مركز همم",
};

const iconMap = [BookOpen, User, TrendingUp, Lightbulb];
const colorMap = [
  { color: "text-blue-500", bg: "bg-blue-50" },
  { color: "text-purple-500", bg: "bg-purple-50" },
  { color: "text-green-500", bg: "bg-green-50" },
  { color: "text-orange-500", bg: "bg-orange-50" },
];

export default async function KhawaterPage() {
  const response = await getKhawatirCategories();
  const categories: KhaterCategory[] = response.data || [];

  if (!response) {
    return;
  }

  return (
    <div className="min-h-screen bg-background">
      <AdminShortcut href="/admin/khawatier" label="إدارة الخواطر في لوحة التحكم" />
      <EditableHeroBanner
        k="khawater"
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
          {categories.length > 0 ? (
            categories.map((category, index) => {
              const Icon = iconMap[index % iconMap.length];
              const style = colorMap[index % colorMap.length];

              return (
                <Link key={category.id} href={`/khawater/${category.id}`}>
                  <Card className="h-full hover:shadow-xl transition-all duration-300 border-none shadow-md group cursor-pointer overflow-hidden pt-0">
                    <CardHeader
                      className={`${style.bg} p-8 text-center transition-colors group-hover:opacity-90`}
                    >
                      <div
                        className={`mx-auto w-16 h-16 rounded-full bg-white flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 transition-transform duration-300`}
                      >
                        <Icon className={`w-8 h-8 ${style.color}`} />
                      </div>
                      <CardTitle className="text-2xl font-bold text-gray-800">
                        {category.name}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-8 text-center">
                      <p className="text-muted-foreground leading-relaxed text-lg">
                        {category.description || "تصفح المقالات في هذا القسم"}
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              );
            })
          ) : (
            <div className="col-span-full text-center py-20">
              <p className="text-muted-foreground text-xl">
                لا توجد أقسام حالياً
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
