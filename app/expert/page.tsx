import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Breadcrumb from "@/components/ui/breadcrumb";
import HeroBanner from "@/components/ui/heroBanner";

export default function ExpertPage() {
  return (
    <>
      <HeroBanner
        title="استشر خبير"
        subtitle="احصل على استشارة من خبرائنا في مختلف المجالات"
      />
      <Breadcrumb
        items={[
          { label: "الصفحة الرئيسية", path: "/" },
          { label: "استشر خبير", path: "/expert" },
        ]}
      />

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
                      <label className="block text-sm font-medium mb-2">
                        الاسم
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                        placeholder="أدخل اسمك الكامل"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        رقم الواتساب (مع مقدمة الدولة){" "}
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
                      نوع الاستشارة
                    </label>
                    <select className="w-full px-4 py-3 rounded-xl border border-input bg-background">
                      <option>استشارة تربوية</option>
                      <option>استشارة إدارية</option>
                      <option>استشارة قيادية</option>
                      <option>استشارة شخصية</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      اكتب الاستشاره
                    </label>
                    <textarea
                      rows={5}
                      className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                      placeholder="اشرح بالتفصيل ما تحتاج استشارة بشأنه..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      أي ملاحظات
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                      placeholder="اكتب ملاحظك"
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full rounded-full bg-linear-to-r from-secondary to-primary text-white font-bold"
                  >
                    إرسال الطلب
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </>
  );
}
