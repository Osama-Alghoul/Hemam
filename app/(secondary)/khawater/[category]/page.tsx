import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import HeroBanner from "@/components/ui/heroBanner";
import Breadcrumb from "@/components/ui/breadcrumb";
import { ArrowLeft, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

const categories: Record<string, { title: string; description: string }> = {
  educational: {
    title: "تربويات",
    description: "مقالات ومواضيع تربوية هادفة",
  },
  leader: {
    title: "قائد النهضة",
    description: "صفات ومهارات القائد الناجح",
  },
  success: {
    title: "على درب النجاح",
    description: "خطوات عملية وقصص ملهمة",
  },
};

const dummyArticles = [
  {
    id: "1",
    title: "كيف تبني عادة جديدة",
    excerpt: "خطوات عملية لبناء عادات إيجابية تدوم معك طوال العمر...",
    date: "2024-01-15",
    image: "/placeholder.svg",
  },
  {
    id: "2",
    title: "فن إدارة الوقت",
    excerpt: "استراتيجيات فعالة لزيادة إنتاجيتك وتنظيم وقتك بشكل أفضل...",
    date: "2024-01-10",
    image: "/placeholder.svg",
  },
  {
    id: "3",
    title: "أسرار القيادة المؤثرة",
    excerpt:
      "تعرف على الصفات التي تجعل منك قائداً ملهماً ومؤثراً في من حولك...",
    date: "2024-01-05",
    image: "/placeholder.svg",
  },
  {
    id: "4",
    title: "رحلة النجاح تبدأ بخطوة",
    excerpt: "قصص ملهمة لأشخاص بدأوا من الصفر ووصلوا إلى القمة...",
    date: "2024-01-01",
    image: "/placeholder.svg",
  },
];

import { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const categoryInfo = categories[category];

  if (!categoryInfo) {
    return {
      title: "القسم غير موجود - مركز همم",
    };
  }

  return {
    title: `${categoryInfo.title} - مركز همم`,
    description: categoryInfo.description,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const categoryInfo = categories[category];

  if (!categoryInfo) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background">
      <HeroBanner
        title={categoryInfo.title}
        subtitle={categoryInfo.description}
      />

      <Breadcrumb
        items={[
          { label: "الصفحة الرئيسية", path: "/" },
          { label: "نسيميات وخواطر", path: "/khawater" },
          { label: categoryInfo.title, path: `/khawater/${category}` },
        ]}
      />

      <section className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {dummyArticles.map((article) => (
            <Card
              key={article.id}
              className="overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col h-full rounded-2xl border-none shadow-md"
            >
              <CardContent className="px-6 flex-1">
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                  <Calendar className="w-4 h-4" />
                  <span>{article.date}</span>
                </div>
                <h3 className="text-xl font-bold mb-3 line-clamp-2 hover:text-primary transition-colors">
                  <Link href={`/khawater/${category}/${article.id}`}>
                    {article.title}
                  </Link>
                </h3>
                <p className="text-muted-foreground line-clamp-3 leading-relaxed">
                  {article.excerpt}
                </p>
              </CardContent>
              <CardFooter className="p-6 pt-0 mt-auto">
                <Link
                  href={`/khawater/${category}/${article.id}`}
                  className="w-full"
                >
                  <Button
                    variant="outline"
                    className="w-full gap-2 hover:bg-primary hover:text-white transition-colors group"
                  >
                    اقرأ المزيد
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
