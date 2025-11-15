import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import Link from 'next/link'
import { Star } from 'lucide-react'

export default function ReviewsPage() {
  const reviews = [
    {
      name: 'محمد أحمد',
      avatar: '/diverse-person.png',
      program: 'مخيم القيادة الشبابية',
      rating: 5,
      review: 'تجربة رائعة ومفيدة جداً. تعلمت الكثير من المهارات القيادية التي ساعدتني في حياتي العملية.',
    },
    {
      name: 'فاطمة علي',
      avatar: '/diverse-group-two.png',
      program: 'برنامج نماء',
      rating: 5,
      review: 'برنامج متميز بكل المقاييس. المدربون محترفون والمحتوى ثري ومفيد.',
    },
    {
      name: 'عبدالله خالد',
      avatar: '/diverse-group-outdoors.png',
      program: 'أكاديمية صفوة',
      rating: 5,
      review: 'أنصح الجميع بالمشاركة. البرنامج غير حياتي للأفضل وساعدني على تطوير مهاراتي.',
    },
    {
      name: 'نورة سعيد',
      avatar: '/diverse-group-four.png',
      program: 'مخيم الإبداع والابتكار',
      rating: 5,
      review: 'تجربة لا تُنسى. تعلمت كيف أفكر بطريقة إبداعية وأحول الأفكار إلى واقع.',
    },
    {
      name: 'سلمان محمد',
      avatar: '/diverse-group-five.png',
      program: 'روافد المجد',
      rating: 5,
      review: 'برنامج شامل ومتكامل. استفدت من كل ورشة وكل نشاط فيه.',
    },
    {
      name: 'مريم عبدالرحمن',
      avatar: '/diverse-group-six.png',
      program: 'مخيم القيادة الشبابية',
      rating: 5,
      review: 'أفضل مخيم شاركت فيه. المدربون رائعون والأنشطة متنوعة ومفيدة.',
    },
  ]

  return (
    <>
      <Navbar />

      {/* Breadcrumb */}
      <div className="bg-muted/30 py-4">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-primary">الرئيسية</Link>
            <span>/</span>
            <span className="text-foreground">آراء المشاركين</span>
          </div>
        </div>
      </div>

      {/* Hero */}
      <section className="py-16 bg-gradient-to-br from-accent via-secondary to-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">آراء المشاركين</h1>
          <p className="text-xl text-balance max-w-2xl mx-auto opacity-95">
            اقرأ تجارب وآراء من شاركوا في برامجنا ومخيماتنا
          </p>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reviews.map((review, index) => (
              <Card key={index} className="rounded-3xl hover:shadow-lg transition-shadow">
                <CardContent className="p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <Avatar className="h-16 w-16">
                      <AvatarImage src={review.avatar || "/placeholder.svg"} alt={review.name} />
                      <AvatarFallback className="bg-gradient-to-br from-accent to-primary text-white">
                        {review.name.slice(0, 2)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-bold text-lg">{review.name}</h3>
                      <p className="text-sm text-muted-foreground">{review.program}</p>
                    </div>
                  </div>
                  <div className="flex gap-1 mb-4">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{review.review}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
