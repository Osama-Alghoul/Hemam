'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { useState } from 'react'
import { Upload, CheckCircle } from 'lucide-react'

export default function JoinPage() {
  const [step, setStep] = useState(1)

  return (
    <>
      <Navbar />

      {/* Breadcrumb */}
      <div className="bg-muted/30 py-4">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-primary">الرئيسية</Link>
            <span>/</span>
            <span className="text-foreground">انضم كمدرب</span>
          </div>
        </div>
      </div>

      {/* Hero */}
      <section className="py-16 bg-gradient-to-br from-accent via-secondary to-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">انضم إلى فريقنا</h1>
          <p className="text-xl text-balance max-w-2xl mx-auto opacity-95">
            كن جزءاً من رحلة بناء جيل واعٍ ومتميز
          </p>
        </div>
      </section>

      {/* Form */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            {/* Progress Steps */}
            <div className="flex items-center justify-between mb-12">
              {[1, 2, 3, 4].map((num) => (
                <div key={num} className="flex items-center flex-1">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                      step >= num
                        ? 'bg-gradient-to-br from-accent to-primary text-white'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {step > num ? <CheckCircle className="h-6 w-6" /> : num}
                  </div>
                  {num < 4 && (
                    <div
                      className={`h-1 flex-1 mx-2 ${
                        step > num ? 'bg-primary' : 'bg-muted'
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>

            <Card className="rounded-3xl">
              <CardContent className="p-8">
                {step === 1 && (
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold">المعلومات الشخصية</h2>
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
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold">الخبرة والمهارات</h2>
                    <div>
                      <label className="block text-sm font-medium mb-2">المؤهل العلمي</label>
                      <select className="w-full px-4 py-3 rounded-xl border border-input bg-background">
                        <option>اختر المؤهل</option>
                        <option>ثانوية عامة</option>
                        <option>بكالوريوس</option>
                        <option>ماجستير</option>
                        <option>دكتوراه</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">التخصص</label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                        placeholder="أدخل تخصصك"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">سنوات الخبرة في التدريب</label>
                      <input
                        type="number"
                        className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                        placeholder="عدد السنوات"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">المجالات التي يمكنك التدريب فيها</label>
                      <textarea
                        rows={4}
                        className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                        placeholder="اذكر المجالات والموضوعات التي تتقنها..."
                      />
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold">رفع المستندات</h2>
                    <div className="space-y-4">
                      {[
                        'السيرة الذاتية (PDF)',
                        'صورة من الهوية',
                        'شهادات الخبرة (اختياري)',
                      ].map((doc, index) => (
                        <div key={index} className="border-2 border-dashed border-border rounded-2xl p-6 text-center hover:border-primary transition-colors cursor-pointer">
                          <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                          <p className="text-sm font-medium mb-1">{doc}</p>
                          <p className="text-xs text-muted-foreground">اسحب الملف هنا أو انقر للاختيار</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {step === 4 && (
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold">معلومات إضافية</h2>
                    <div>
                      <label className="block text-sm font-medium mb-2">لماذا تريد الانضمام لفريق همم؟</label>
                      <textarea
                        rows={5}
                        className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                        placeholder="أخبرنا عن دوافعك وأهدافك..."
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">ما الذي يميزك كمدرب؟</label>
                      <textarea
                        rows={5}
                        className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                        placeholder="اذكر نقاط قوتك ومهاراتك الخاصة..."
                      />
                    </div>
                  </div>
                )}

                <div className="flex gap-4 mt-8">
                  {step > 1 && (
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={() => setStep(step - 1)}
                      className="flex-1 rounded-full"
                    >
                      السابق
                    </Button>
                  )}
                  <Button
                    size="lg"
                    onClick={() => {
                      if (step < 4) setStep(step + 1)
                    }}
                    className="flex-1 rounded-full bg-gradient-to-r from-secondary to-primary text-white font-bold"
                  >
                    {step === 4 ? 'إرسال الطلب' : 'التالي'}
                  </Button>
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
