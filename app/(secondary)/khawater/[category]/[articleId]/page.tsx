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

const categories: Record<string, { title: string }> = {
  educational: { title: "تربويات" },
  leader: { title: "قائد النهضة" },
  success: { title: "على درب النجاح" },
};

// Dummy data for the specific article
const articleData = {
  title: "كيف تبني عادة جديدة",
  images: [
    "/anuual/anuual11.jpg",
    "/anuual/anuual11.jpg",
    "/anuual/anuual11.jpg",
    "/anuual/anuual11.jpg",
    "/anuual/anuual11.jpg",
  ], // Using existing placeholder images
};

import { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; articleId: string }>;
}): Promise<Metadata> {
  const { articleId } = await params;

  // In real app, fetch article by id
  return {
    title: `${articleData.title} - مركز همم`,
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ category: string; articleId: string }>;
}) {
  const { category, articleId } = await params;
  const categoryInfo = categories[category];

  if (!categoryInfo) {
    notFound();
  }

  // In a real app, you would fetch the article by articleId here
  const article = {
    ...articleData,
    id: articleId,
  };

  return (
    <div className="min-h-screen bg-background">
      <HeroBanner title={article.title} subtitle={categoryInfo.title} />

      <Breadcrumb
        items={[
          { label: "الصفحة الرئيسية", path: "/" },
          { label: "نسيميات وخواطر", path: "/khawater" },
          { label: categoryInfo.title, path: `/khawater/${category}` },
          { label: article.title, path: `/khawater/${category}/${articleId}` },
        ]}
      />

      <section className="container mx-auto px-4 py-16">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">معرض الصور</h2>
            <p className="text-muted-foreground">استعرض محتوى المقال المصور</p>
          </div>

          <div className="relative px-8 md:px-12">
            <Carousel
              opts={{
                align: "start",
                direction: "rtl",
              }}
              className="w-full"
            >
              <CarouselContent>
                {article.images.map((image, index) => (
                  <CarouselItem
                    key={index}
                    className="md:basis-1/2 lg:basis-1/3 p-2"
                  >
                    <ImageCardWithModal
                      title={``}
                      showHeader={false}
                      images={article.images}
                      className="p-0"
                    />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </div>
        </div>
      </section>
    </div>
  );
}
