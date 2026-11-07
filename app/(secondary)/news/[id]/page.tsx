import { Button } from "@/components/ui/button";
import Image from "next/image";
import { Metadata } from "next";
import { getNewsItem } from "@/lib/api";
import { NewsItem } from "@/types/news";
import { notFound } from "next/navigation";
import Link from "next/link";
import { AdminShortcut } from "@/components/editable/admin-shortcut";

const STORAGE_URL = process.env.NEXT_PUBLIC_STORAGE || "";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  try {
    const data = await getNewsItem(id);
    const newsItem: NewsItem = data.data || data; // Handle resource wrapper
    return {
      title: `${newsItem.title} - مركز همم`,
      description: newsItem.description?.substring(0, 160),
    };
  } catch (e) {
    return {
      title: "الخبر - مركز همم",
    };
  }
}

export default async function News({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  let newsItem: NewsItem | null = null;

  try {
    const data = await getNewsItem(id);
    newsItem = data.data || data;
  } catch (e) {
    notFound();
  }

  if (!newsItem) {
    notFound();
  }

  return (
    <section className="py-20 min-h-[60vh] flex items-center">
      <AdminShortcut href={`/admin/news?edit=${id}`} label="تعديل الخبر في لوحة التحكم" />
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="relative h-[300px] md:h-[400px] w-full">
            <Image
              src={newsItem.image_url || "/logo.png"}
              alt={newsItem.title}
              fill
              className="object-cover"
            />
          </div>
          <div className="p-8 md:p-12">
            <h1 className="text-3xl md:text-4xl font-bold mb-6 text-slate-900 leading-tight">
              {newsItem.title}
            </h1>

            {newsItem.published_at && (
              <p className="text-slate-400 text-sm mb-8 flex items-center gap-2">
                <span>
                  {new Date(newsItem.published_at).toLocaleDateString("ar-EG")}
                </span>
              </p>
            )}

            <div className="prose prose-lg prose-slate max-w-none text-slate-600 leading-relaxed whitespace-pre-wrap">
              {newsItem.description}
            </div>

            {newsItem.button_link && (
              <div className="mt-10 pt-8 border-t border-slate-100">
                <Link href={newsItem.button_link} target="_blank">
                  <Button size="lg" className="w-full md:w-auto">
                    {newsItem.button_text || "المزيد من التفاصيل"}
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
