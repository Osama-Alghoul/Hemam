import { Suspense } from "react";
import Breadcrumb from "@/components/ui/breadcrumb";
import HeroBanner from "@/components/ui/heroBanner";
import ReviewsGrid from "@/components/reviews/reviewsGrid";
import { Loader2 } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "التقييمات - مركز همم",
  description: "آراء المشاركين والمستفيدين من برامجنا",
};

export default function ReviewsPage() {
  return (
    <>
      <HeroBanner
        title="آراء المشاركين"
        subtitle="اقرأ تجارب وآراء من شاركوا في برامجنا ومخيماتنا"
      />
      <Breadcrumb
        items={[
          { label: "الصفحة الرئيسية", path: "/" },
          { label: "آراء المشاركين", path: "/reviews" },
        ]}
      />
      <Suspense
        fallback={
          <div className="flex justify-center items-center py-20">
            <Loader2 className="h-10 w-10 animate-spin text-primary" />
          </div>
        }
      >
        <ReviewsGrid />
      </Suspense>
    </>
  );
}
