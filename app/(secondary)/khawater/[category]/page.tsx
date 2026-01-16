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
import { getKhawatirCategories, getKhawatirPosts } from "@/lib/api";
import { KhaterCategory, KhaterPost } from "@/types/khawatir";
import { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category: categoryId } = await params;
  const categoriesRes = await getKhawatirCategories();
  const category = (categoriesRes.data || []).find(
    (c: KhaterCategory) => c.id.toString() === categoryId
  );

  if (!category) {
    return {
      title: "القسم غير موجود - مركز همم",
    };
  }

  return {
    title: `${category.name.ar} - مركز همم`,
    description: category.description?.ar,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: categoryId } = await params;

  // Fetch Category Info
  const categoriesRes = await getKhawatirCategories();
  const category = (categoriesRes.data || []).find(
    (c: KhaterCategory) => c.id.toString() === categoryId
  );

  if (!category) {
    notFound();
  }

  // Fetch Posts
  const postsRes = await getKhawatirPosts(categoryId);
  const posts: KhaterPost[] = postsRes.data || [];

  return (
    <div className="min-h-screen bg-background">
      <HeroBanner
        title={category.name.ar}
        subtitle={category.description?.ar || "تصفح أحدث المقالات والخواطر"}
      />

      <Breadcrumb
        items={[
          { label: "الصفحة الرئيسية", path: "/" },
          { label: "نسيميات وخواطر", path: "/khawater" },
          { label: category.name.ar, path: `/khawater/${categoryId}` },
        ]}
      />

      <section className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.length > 0 ? (
            posts.map((post) => (
              <Card
                key={post.id}
                className="overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col h-full rounded-2xl border-none shadow-md"
              >
                <CardContent className="px-6 flex-1 pt-6">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                    <Calendar className="w-4 h-4" />
                    <span>{post.date || "بدون تاريخ"}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3 line-clamp-2 hover:text-primary transition-colors">
                    <Link href={`/khawater/${categoryId}/${post.id}`}>
                      {post.title.ar}
                    </Link>
                  </h3>
                  <p className="text-muted-foreground line-clamp-3 leading-relaxed">
                    {post.excerpt?.ar || "تصفح المقال لمزيد من التفاصيل..."}
                  </p>
                </CardContent>
                <CardFooter className="p-6 pt-0 mt-auto">
                  <Link
                    href={`/khawater/${categoryId}/${post.id}`}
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
            ))
          ) : (
            <div className="col-span-full text-center py-20 bg-muted/30 rounded-3xl border-2 border-dashed">
              <p className="text-muted-foreground text-xl">
                لا توجد مقالات في هذا القسم حالياً
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
