import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function ExpertPage() {
  return (
    <>
      <Navbar />

      {/* Breadcrumb */}
      <div className="bg-muted/30 py-4">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-primary">الرئيسية</Link>
            <span>/</span>
            <span className="text-foreground">اسأل خبير</span>
          </div>
        </div>
      </div>

      {/* Hero */}
      <section className="py-16 bg-gradient-to-br from-accent via-secondary to-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">اسأل خبير</h1>
          <p className="text-xl text-balance max-w-2xl mx-auto opacity-95">
            احصل على استشارة من خبرائنا في مختلف المجالات
          </p>
        </div>
      </section>

      {/* Form */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <Card className="rounded-3xl">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-6">نموذج طلب الاستشارة</h2>
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">الاسم الكامل</label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                        placeholder="أدخل اسمك الكامل"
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
                    <label className="block text-sm font-medium mb-2">المجال</label>
                    <select className="w-full px-4 py-3 rounded-xl border border-input bg-background">
                      <option>اختر المجال</option>
                      <option>التطوير الشخصي</option>
                      <option>القيادة والإدارة</option>
                      <option>التخطيط المهني</option>
                      <option>المهارات الاجتماعية</option>
                      <option>الإبداع والابتكار</option>
                      <option>أخرى</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">عنوان الاستشارة</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                      placeholder="اكتب عنواناً موجزاً لاستشارتك"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">تفاصيل الاستشارة</label>
                    <textarea
                      rows={6}
                      className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                      placeholder="اشرح بالتفصيل ما تحتاج استشارة بشأنه..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">الوقت المفضل للتواصل</label>
                    <select className="w-full px-4 py-3 rounded-xl border border-input bg-background">
                      <option>اختر الوقت</option>
                      <option>صباحاً (8 - 12)</option>
                      <option>ظهراً (12 - 4)</option>
                      <option>مساءً (4 - 8)</option>
                      <option>أي وقت</option>
                    </select>
                  </div>
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full rounded-full bg-gradient-to-r from-secondary to-primary text-white font-bold"
                  >
                    إرسال الطلب
                  </Button>
                </form>
              </CardContent>
            </Card>

            <div className="mt-8 text-center text-muted-foreground">
              <p>سيتم التواصل معك خلال 24-48 ساعة عمل</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
