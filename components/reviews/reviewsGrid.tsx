import { Star } from "lucide-react";
import { Card, CardContent } from "../ui/card";

export default function ReviewsGrid() {
  const reviews = [
    {
      name: "محمد أحمد",
      avatar: "/diverse-person.png",
      program: "مخيم القيادة الشبابية",
      rating: 5,
      review:
        "تجربة رائعة ومفيدة جداً. تعلمت الكثير من المهارات القيادية التي ساعدتني في حياتي العملية.",
    },
    {
      name: "فاطمة علي",
      avatar: "/diverse-group-two.png",
      program: "برنامج نماء",
      rating: 5,
      review: "برنامج متميز بكل المقاييس. المدربون محترفون والمحتوى ثري ومفيد.",
    },
    {
      name: "عبدالله خالد",
      avatar: "/diverse-group-outdoors.png",
      program: "أكاديمية صفوة",
      rating: 5,
      review:
        "أنصح الجميع بالمشاركة. البرنامج غير حياتي للأفضل وساعدني على تطوير مهاراتي.",
    },
    {
      name: "نورة سعيد",
      avatar: "/diverse-group-four.png",
      program: "مخيم الإبداع والابتكار",
      rating: 5,
      review:
        "تجربة لا تُنسى. تعلمت كيف أفكر بطريقة إبداعية وأحول الأفكار إلى واقع.",
    },
    {
      name: "سلمان محمد",
      avatar: "/diverse-group-five.png",
      program: "روافد المجد",
      rating: 5,
      review: "برنامج شامل ومتكامل. استفدت من كل ورشة وكل نشاط فيه.",
    },
    {
      name: "مريم عبدالرحمن",
      avatar: "/diverse-group-six.png",
      program: "مخيم القيادة الشبابية",
      rating: 5,
      review: "أفضل مخيم شاركت فيه. المدربون رائعون والأنشطة متنوعة ومفيدة.",
    },
  ];
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <Card
              key={index}
              className="rounded-3xl hover:shadow-lg transition-shadow p-0"
            >
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-4">
                  <div>
                    <h3 className="font-bold text-lg">{review.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {review.program}
                    </p>
                  </div>
                </div>
                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  {review.review}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
