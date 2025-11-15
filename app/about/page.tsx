import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Card, CardContent } from '@/components/ui/card'
import Link from 'next/link'
import { Target, Eye, Heart } from 'lucide-react'

export default function AboutPage() {
  return (
    <>
      <Navbar />

      {/* Breadcrumb */}
      <div className="bg-muted/30 py-4">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-primary">الرئيسية</Link>
            <span>/</span>
            <span className="text-foreground">عن همم</span>
          </div>
        </div>
      </div>

      {/* Hero */}
      <section className="py-16 bg-gradient-to-br from-accent via-secondary to-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">عن همم</h1>
          <p className="text-xl text-balance max-w-2xl mx-auto opacity-95">
            جيل يسمو وأحلام تشرق
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-12">
            <Card className="rounded-3xl">
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold mb-6">من نحن</h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                  همم هي منظمة غير ربحية تهدف إلى تطوير الشباب وبناء قدراتهم من خلال برامج تدريبية ومخيمات تعليمية ومشاريع تنموية متنوعة.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  نؤمن بأن الشباب هم ركيزة المستقبل وأن الاستثمار فيهم هو الطريق لبناء مجتمع واعٍ ومتطور.
                </p>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="rounded-3xl">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center">
                    <Target className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">رؤيتنا</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    أن نكون الخيار الأول في تطوير الشباب وبناء جيل واعٍ ومتميز
                  </p>
                </CardContent>
              </Card>

              <Card className="rounded-3xl">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center">
                    <Eye className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">رسالتنا</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    تقديم برامج نوعية تساهم في بناء قدرات الشباب وتطوير مهاراتهم
                  </p>
                </CardContent>
              </Card>

              <Card className="rounded-3xl">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center">
                    <Heart className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">قيمنا</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    التميز، الإبداع، المسؤولية، الشراكة، والتطوير المستمر
                  </p>
                </CardContent>
              </Card>
            </div>

            <Card className="rounded-3xl">
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold mb-6">أهدافنا</h2>
                <div className="space-y-4">
                  {[
                    'تطوير مهارات الشباب وقدراتهم في مختلف المجالات',
                    'بناء جيل واعٍ قادر على المساهمة في تطوير المجتمع',
                    'تعزيز القيم الإيجابية والمهارات الحياتية',
                    'تقديم فرص تدريبية وتعليمية نوعية',
                    'بناء شراكات فاعلة مع مختلف القطاعات',
                  ].map((goal, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-white text-sm font-bold">{index + 1}</span>
                      </div>
                      <p className="text-lg text-muted-foreground">{goal}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
