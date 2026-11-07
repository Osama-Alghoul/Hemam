import { notFound } from "next/navigation";
import HeroBanner from "@/components/ui/heroBanner";
import Breadcrumb from "@/components/ui/breadcrumb";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { ImageCardWithModal } from "@/components/ui/imageCardWithModal";
import { getKhaterPost, getKhawatirCategories } from "@/lib/api";
import { KhaterCategory, KhaterPost } from "@/types/khawatir";
import { Metadata } from "next";
import { AdminShortcut } from "@/components/editable/admin-shortcut";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; articleId: string }>;
}): Promise<Metadata> {
  const { articleId } = await params;
  const postRes = await getKhaterPost(articleId);
  const post: KhaterPost = postRes.data;

  if (!post) {
    return {
      title: "المقال غير موجود - مركز همم",
    };
  }

  return {
    title: `${post.title} - مركز همم`,
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ category: string; articleId: string }>;
}) {
  const { category: categoryId, articleId } = await params;

  // Fetch Category Info for Breadcrumbs
  const categoriesRes = await getKhawatirCategories();
  const category = (categoriesRes.data || []).find(
    (c: KhaterCategory) => c.id.toString() === categoryId,
  );

  if (!category) {
    notFound();
  }

  // Fetch Post Details
  const postRes = await getKhaterPost(articleId);
  const post: KhaterPost = postRes.data;

  if (!post) {
    notFound();
  }

  const articleImages = post.images
    .map((img) => img.url)
    .filter((url): url is string => !!url);

  return (
    <div className="min-h-screen bg-background">
      <AdminShortcut href="/admin/khawatier" label="إدارة الخواطر في لوحة التحكم" />
      <HeroBanner title={post.title} subtitle={category.name} />

      <Breadcrumb
        items={[
          { label: "الصفحة الرئيسية", path: "/" },
          { label: "نسيميات وخواطر", path: "/khawater" },
          { label: category.name, path: `/khawater/${categoryId}` },
          {
            label: post.title,
            path: `/khawater/${categoryId}/${articleId}`,
          },
        ]}
      />

      <section className="container mx-auto px-4 py-16">
        <div className="max-w-5xl mx-auto">
          {post.excerpt && (
            <div className="mb-16 bg-muted/20 p-8 rounded-3xl border border-border">
              <p className="text-xl leading-relaxed text-muted-foreground italic text-center">
                "{post.excerpt}"
              </p>
            </div>
          )}

          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">معرض الصور</h2>
            <p className="text-muted-foreground">استعرض محتوى المقال المصور</p>
          </div>

          {articleImages.length > 0 ? (
            <div className="relative px-8 md:px-12">
              <Carousel
                opts={{
                  align: "start",
                  direction: "rtl",
                }}
                className="w-full"
              >
                <CarouselContent>
                  {articleImages.map((image, index) => (
                    <CarouselItem
                      key={index}
                      className="md:basis-1/2 lg:basis-1/3 p-2"
                    >
                      <ImageCardWithModal
                        title={``}
                        showHeader={false}
                        images={articleImages}
                        initialIndex={index}
                        className="p-0"
                      />
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="-right-12" />
                <CarouselNext className="-left-12" />
              </Carousel>
            </div>
          ) : (
            <div className="text-center py-10 bg-muted/30 rounded-2xl border-2 border-dashed">
              <p className="text-muted-foreground">
                لا توجد صور لهذا المقال حالياً
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
