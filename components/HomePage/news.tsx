"use client";

import { useEffect, useState } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../ui/carousel";
import { ImageCardWithModal } from "../ui/imageCardWithModal";
import { getNews } from "@/lib/api";
import { NewsItem } from "@/types/news";

const STORAGE_URL = process.env.NEXT_PUBLIC_STORAGE || "";

export default function News() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getNews();
        if (Array.isArray(data)) {
          setNews(data);
        } else if (data && data.data && Array.isArray(data.data)) {
          setNews(data.data);
        } else {
          console.error("News data format invalid", data);
        }
      } catch (error) {
        console.error("Failed to fetch news", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading || news.length === 0) {
    return null; // Or skeleton
  }

  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12">أخبارنا</h2>
        <Carousel
          opts={{
            align: "start",
            direction: "rtl",
          }}
          className="relative w-full max-w-full px-12"
        >
          <CarouselContent>
            {news.map((item) => (
              <CarouselItem
                key={item.id}
                className="md:basis-1/3 lg:basis-1/4 basis-1/2"
              >
                <ImageCardWithModal
                  href={`/news/${item.id}`}
                  title={item.title}
                  images={
                    item.image
                      ? [
                          item.image.startsWith("http")
                            ? item.image
                            : `${STORAGE_URL}/${item.image}`,
                        ]
                      : ["/logo.png"]
                  }
                  description={item.description}
                />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-2" />
          <CarouselNext className="right-2" />
        </Carousel>
      </div>
    </section>
  );
}
