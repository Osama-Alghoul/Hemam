import Breadcrumb from "@/components/ui/breadcrumb";
import HeroBanner from "@/components/ui/heroBanner";
import ReviewsGrid from "@/components/reviews/reviewsGrid";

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
      <ReviewsGrid />
    </>
  );
}
