import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Heart } from 'lucide-react'

export default function DonatePage() {
  const amounts = [100, 250, 500, 1000]

  return (
    <>
      <Navbar />

      {/* Breadcrumb */}
      <div className="bg-muted/30 py-4">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-primary">الرئيسية</Link>
            <span>/</span>
            <span className="text-foreground">التبرع</span>
          </div>
        </div>
      </div>

      {/* Hero */}
      <section className="py-16 bg-gradient-to-br from-accent via-secondary to-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <Heart className="h-16 w-16 mx-auto mb-6" />
          <h1 className="text-5xl font-bold mb-4">ساهم معنا</h1>
          <p className="text-xl text-balance max-w-2xl mx-auto opacity-95">
            تبرعك يساهم في بناء جيل واعٍ ومتميز
          </p>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">أثر تبرعك</h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              تبرعك يساعدنا على تقديم برامج نوعية لتطوير الشباب وبناء مهاراتهم
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {[
              { amount: '100 ريال', description: 'يدعم مشاركة شاب في ورشة عمل واحدة' },
              { amount: '500 ريال', description: 'يدعم مشاركة شاب في برنامج تدريبي كامل' },
              { amount: '1000 ريال', description: 'يدعم مشاركة شاب في مخيم تدريبي متكامل' },
            ].map((item, index) => (
              <Card key={index} className="rounded-3xl text-center">
                <CardContent className="p-8">
                  <div className="text-4xl font-bold text-primary mb-3">{item.amount}</div>
                  <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Donation Form */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <Card className="rounded-3xl">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-6 text-center">نموذج التبرع</h2>
                <form className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-4">اختر المبلغ</label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {amounts.map((amount) => (
                        <button
                          key={amount}
                          type="button"
                          className="py-4 px-6 rounded-xl border-2 border-primary text-primary hover:bg-primary hover:text-white transition-colors font-bold text-lg"
                        >
                          {amount} ريال
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">أو أدخل مبلغاً آخر</label>
                    <input
                      type="number"
                      className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                      placeholder="أدخل المبلغ بالريال"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">الاسم الكامل</label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                        placeholder="اسمك الكامل"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">رقم الجوال</label>
                      <input
                        type="tel"
                        className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                        placeholder="+966 50 123 4567"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">البريد الإلكتروني</label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                      placeholder="email@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">رسالة (اختياري)</label>
                    <textarea
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                      placeholder="اكتب رسالة للفريق..."
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full rounded-full bg-gradient-to-r from-secondary to-primary text-white font-bold"
                  >
                    <Heart className="ml-2 h-5 w-5" />
                    تبرع الآن
                  </Button>

                  <p className="text-sm text-muted-foreground text-center">
                    هذا نموذج توضيحي. سيتم التواصل معك لإتمام التبرع.
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
