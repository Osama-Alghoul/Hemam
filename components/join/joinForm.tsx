"use client";
import { useState } from "react";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";

export default function JoinForm() {
  const [step, setStep] = useState(1);
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <Card className="rounded-3xl">
            <CardContent className="p-8">
              <div className="space-y-6">
                <h2 className="text-2xl font-bold">المعلومات الشخصية</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      الاسم الكامل
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                      placeholder="أدخل اسمك الكامل"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      العمر
                    </label>
                    <input
                      type="number"
                      className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                      placeholder="أدخل عمرك"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      رقم الجوال مع مقدمة البلد
                    </label>
                    <input
                      type="tel"
                      className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                      placeholder="+970 50 123 4567"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      البريد الإلكتروني
                    </label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                      placeholder="email@example.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    مكان الاقامة
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                    placeholder="اين تقيم حالياً"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    الجنس
                  </label>
                  <select className="w-full px-4 py-3 rounded-xl border border-input bg-background">
                    <option value={"male"}>ذكر</option>
                    <option value={"female"}>انثى</option>
                  </select>
                </div>

                <div className="space-y-6 pt-5">
                  <h2 className="text-2xl font-bold">الخبرة والمهارات</h2>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      المؤهل العلمي
                    </label>
                    <select className="w-full px-4 py-3 rounded-xl border border-input bg-background">
                      <option>ثانوية عامة</option>
                      <option>بكالوريوس</option>
                      <option>ماجستير</option>
                      <option>غير ذلك</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      في حال اخترت (غير ذلك)
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      التخصص العام
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                      placeholder="أدخل تخصصك"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      سنوات الخبرة كمدرب؟
                    </label>
                    <input
                      type="number"
                      className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                      placeholder="عدد السنوات"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      إسم البرنامج / الدورة التي ترغب تقديمها مع همم
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                      placeholder="اسم البرنامج / الدورة"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    هل تمتلك صفحات على مواقع التواصل الاجتماعي
                  </label>
                  <textarea
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                    placeholder="أخبرنا عن دوافعك وأهدافك..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    هل قدمت دورات تدريبية مسبقًا
                  </label>
                  <div>
                    <input type="radio" id="yes" name="previousCourses" />
                    <label htmlFor="yes" className="pl-5">
                      نعم
                    </label>

                    <input type="radio" id="no" name="previousCourses"/>
                    <label htmlFor="no">لا</label>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    إذا كان الجواب نعم - أين وما هي؟
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                    placeholder="الدورات التدريبية التي قدمتها"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    ما مخرجات الدورة أو البرنامج التدريبي الذي ستقدمه
                  </label>
                  <textarea
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                    placeholder="مخرجات الدورة / البرنامج"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    نبذة مختصرة عنك
                  </label>
                  <textarea
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                    placeholder="نبذة مختصرة"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    المجال الذي ستدرب فيه
                  </label>
                  <div className="flex justify-between">
                    <div className="[&_div]:flex [&_div]:gap-2 shrink-0">
                      <div>
                        <input type="checkbox" id="leadership" />
                        <label htmlFor="leadership">قيادة</label>
                      </div>
                      <div>
                        <input type="checkbox" id="tarb" />
                        <label htmlFor="tarb">تربية</label>
                      </div>
                      <div>
                        <input type="checkbox" id="odt" />
                        <label htmlFor="odt">فعاليات odt</label>
                      </div>
                      <div>
                        <input type="checkbox" id="rlgn" />
                        <label htmlFor="rlgn">علوم شرعية</label>
                      </div>
                    </div>
                    <div className="[&_div]:flex [&_div]:gap-2 shrink-0">
                      <div>
                        <input type="checkbox" id="mangement" />
                        <label htmlFor="mangement">ادارة</label>
                      </div>
                      <div>
                        <input type="checkbox" id="thinking" />
                        <label htmlFor="thinking">
                          توجيه مجموعات تفكير إبداعي وتحفيزي
                        </label>
                      </div>
                      <div>
                        <input type="checkbox" id="support" />
                        <label htmlFor="support">دعم نفسي</label>
                      </div>
                      <div>
                        <input type="checkbox" id="else" />
                        <label htmlFor="else">غير ذلك</label>
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      في حال اخترت (غير ذلك) - ما المجالات الإضافية التي ترغب
                      بالتدريب فيها
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                      placeholder="المجالات"
                    />
                  </div>
                </div>
              </div>
              <div className="flex gap-4 mt-8">
                <Button
                  size="lg"
                  className="flex-1 rounded-full bg-linear-to-r from-secondary to-primary text-white font-bold"
                >
                  إرسال الطلب
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
