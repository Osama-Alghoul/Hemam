'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import Link from 'next/link'
import { Calendar, MapPin, Users, Clock, Award } from 'lucide-react'
import { use } from 'react'

export default function CampDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)

  return (
    <>
      <Navbar />

      {/* Breadcrumb */}
      <div className="bg-muted/30 py-4">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-primary">الرئيسية</Link>
            <span>/</span>
            <Link href="/camps" className="hover:text-primary">المخيمات</Link>
            <span>/</span>
            <span className="text-foreground">مخيم القيادة الشبابية</span>
          </div>
        </div>
      </div>

      {/* Hero Image */}
      <section className="py-0">
        <div className="container mx-auto px-4">
          <div className="aspect-[21/9] bg-gradient-to-br from-accent/20 to-primary/20 rounded-3xl overflow-hidden">
            <img
              src="/leadership-camp-banner.jpg"
              alt="مخيم القيادة الشبابية"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Camp Details Tabs */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <h1 className="text-4xl font-bold mb-8">مخيم القيادة الشبابية</h1>

            <Tabs defaultValue="details" className="w-full">
              <TabsList className="w-full justify-start mb-8 bg-muted rounded-full p-2">
                <TabsTrigger value="details" className="rounded-full px-6">التفاصيل</TabsTrigger>
                <TabsTrigger value="activities" className="rounded-full px-6">الأنشطة</TabsTrigger>
                <TabsTrigger value="photos" className="rounded-full px-6">الصور</TabsTrigger>
                <TabsTrigger value="register" className="rounded-full px-6">التسجيل</TabsTrigger>
              </TabsList>

              <TabsContent value="details" className="space-y-8">
                <Card className="rounded-3xl">
                  <CardContent className="p-8">
                    <h2 className="text-2xl font-bold mb-6">معلومات المخيم</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center flex-shrink-0">
                          <Calendar className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">التاريخ</p>
                          <p className="font-bold text-lg">15-20 يناير 2025</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center flex-shrink-0">
                          <MapPin className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">الموقع</p>
                          <p className="font-bold text-lg">الرياض، المملكة العربية السعودية</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center flex-shrink-0">
                          <Users className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">السعة</p>
                          <p className="font-bold text-lg">50 مشارك</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center flex-shrink-0">
                          <Clock className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">المدة</p>
                          <p className="font-bold text-lg">6 أيام</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="rounded-3xl">
                  <CardContent className="p-8">
                    <h2 className="text-2xl font-bold mb-4">عن المخيم</h2>
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      مخيم القيادة الشبابية هو برنامج تدريبي متكامل يهدف إلى تطوير مهارات القيادة والتخطيط لدى الشباب من خلال ورش عمل تفاعلية وأنشطة عملية.
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      يتضمن المخيم مجموعة من المحاور الأساسية في القيادة والعمل الجماعي والتخطيط الاستراتيجي، مع تطبيقات عملية ومشاريع جماعية.
                    </p>
                  </CardContent>
                </Card>

                <Card className="rounded-3xl">
                  <CardContent className="p-8">
                    <h2 className="text-2xl font-bold mb-6">ماذا ستتعلم؟</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {[
                        'أساسيات القيادة الفعالة',
                        'مهارات التخطيط الاستراتيجي',
                        'إدارة الفرق والعمل الجماعي',
                        'مهارات التواصل والإقناع',
                        'حل المشكلات واتخاذ القرارات',
                        'بناء الثقة بالنفس',
                      ].map((skill, index) => (
                        <div key={index} className="flex items-center gap-3">
                          <Award className="h-5 w-5 text-primary flex-shrink-0" />
                          <span className="text-muted-foreground">{skill}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="activities" className="space-y-6">
                <Card className="rounded-3xl">
                  <CardContent className="p-8">
                    <h2 className="text-2xl font-bold mb-6">الأنشطة والبرنامج</h2>
                    <div className="space-y-4">
                      {[
                        { day: 'اليوم الأول', activity: 'استقبال المشاركين وجلسة افتتاحية' },
                        { day: 'اليوم الثاني', activity: 'ورشة عمل: أساسيات القيادة' },
                        { day: 'اليوم الثالث', activity: 'تدريب عملي: العمل الجماعي' },
                        { day: 'اليوم الرابع', activity: 'مشروع جماعي تطبيقي' },
                        { day: 'اليوم الخامس', activity: 'ورشة عمل: التخطيط الاستراتيجي' },
                        { day: 'اليوم السادس', activity: 'عرض المشاريع والحفل الختامي' },
                      ].map((item, index) => (
                        <div key={index} className="flex items-start gap-4 p-4 bg-muted/50 rounded-2xl">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center flex-shrink-0 text-white font-bold">
                            {index + 1}
                          </div>
                          <div>
                            <p className="font-bold">{item.day}</p>
                            <p className="text-muted-foreground">{item.activity}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="photos" className="space-y-6">
                <Card className="rounded-3xl">
                  <CardContent className="p-8">
                    <h2 className="text-2xl font-bold mb-6">معرض الصور</h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {[1, 2, 3, 4, 5, 6].map((photo) => (
                        <div
                          key={photo}
                          className="aspect-square bg-gradient-to-br from-accent/20 to-primary/20 rounded-2xl overflow-hidden cursor-pointer hover:scale-105 transition-transform"
                        >
                          <img
                            src={`/camp-activity-.jpg?height=300&width=300&query=camp+activity+${photo}`}
                            alt={`صورة ${photo}`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="register" className="space-y-6">
                <Card className="rounded-3xl">
                  <CardContent className="p-8">
                    <h2 className="text-2xl font-bold mb-6">نموذج التسجيل</h2>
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
                          <label className="block text-sm font-medium mb-2">العمر</label>
                          <input
                            type="number"
                            className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                            placeholder="أدخل عمرك"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium mb-2">رقم الجوال</label>
                          <input
                            type="tel"
                            className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                            placeholder="+966 50 123 4567"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2">البريد الإلكتروني</label>
                          <input
                            type="email"
                            className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                            placeholder="email@example.com"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">المدينة</label>
                        <input
                          type="text"
                          className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                          placeholder="أدخل مدينتك"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">لماذا تريد المشاركة؟</label>
                        <textarea
                          rows={4}
                          className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                          placeholder="أخبرنا عن دافعك للمشاركة..."
                        />
                      </div>
                      <Button
                        type="submit"
                        size="lg"
                        className="w-full rounded-full bg-gradient-to-r from-secondary to-primary text-white font-bold"
                      >
                        تأكيد التسجيل
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
