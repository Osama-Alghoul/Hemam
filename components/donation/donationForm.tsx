import { Heart } from "lucide-react";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";

export default function DonationForm() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <Card className="rounded-3xl">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6 text-center">
                نموذج التبرع
              </h2>
              <form className="space-y-6">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      الاسم الكامل
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                      placeholder="اسمك الكامل"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      رقم الجوال مع مقدمة الدولة
                    </label>
                    <input
                      type="tel"
                      className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                      placeholder="+972 50 123 4567"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    الدولة
                  </label>
                  <input
                    className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                    placeholder="اسم الدولة"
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

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      مبلغ التبرع
                    </label>
                    <input
                      type="number"
                      className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                      placeholder="ما هو مبلغ التبرع؟"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      العملة
                    </label>
                    <select
                      className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                    >
                      <option value="ISR">شيكل اسرائيلي</option>
                      <option value="USD">دولار امريكي</option>
                      <option value="EUR">يورو اوروبي</option>
                      <option value="TRY">ليرة تركية</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    رسالة (اختياري)
                  </label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                    placeholder="اكتب رسالة للفريق..."
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full rounded-full bg-linear-to-r from-secondary to-primary text-white font-bold"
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
  );
}
