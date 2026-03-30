import { Navbar } from "@/components/navbar";
import Footer from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { Target, Eye, Heart } from "lucide-react";
import Breadcrumb from "@/components/ui/breadcrumb";
import HeroBanner from "@/components/ui/heroBanner";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "من نحن - مركز همم",
  description: "تعرف على مركز همم ورؤيته ورسالته",
};

export default function AboutPage() {
  return (
    <>
      <HeroBanner title="عن همم" subtitle=" جيل يسمو وأحلام تشرق" />
      <Breadcrumb
        items={[
          { label: "الصفحة الرئيسية", path: "/" },
          { label: "عن همم", path: "/about" },
        ]}
      />
      {/* About Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-12">
            <Card className="rounded-3xl">
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold mb-6">خاطرة التأسيس</h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                  من بين ركام العتمةِ ينبثقُ النور، ومن وحيِ الألمِ يُشرق
                  الأمل. بدأت مسيرةُ وفكرة هِمم في التأسيس في أواخر عام 2018
                  بشهر 11 خاصةً لإقامةِ مُلتقىً شبابيٍ يرفعُ من كفاءةِ الشباب
                  ويهتم برعايةِ الموهوبين وبناء الشخصيات القيادية الفعّالة التي
                  يُرى ثمرها وخيرها في المجتمعات، في ظلِّ الظروفِ التي نعيشها في
                  بيت المقدس ونُدرة المؤسسات التي تُعنى بهذا الشأن، دون
                  انتماءٍ لأي حزبٍ أو لونٍ سياسيٍ فاتحةً أبوابها لجميع شبابِ
                  ورواد القدس.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  نؤمن بأن الشباب هم ركيزة المستقبل وأن الاستثمار فيهم هو الطريق
                  لبناء مجتمع واعٍ ومتطور.
                </p>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="rounded-3xl">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-linear-to-br from-accent to-primary flex items-center justify-center">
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
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-linear-to-br from-accent to-primary flex items-center justify-center">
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
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-linear-to-br from-accent to-primary flex items-center justify-center">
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
                    "	دعمُ الشبابِ بالمهارات والإمكانيات المستطاع تقديمها وتوجيه الإنفعالات السلوكية لتمكينهم من تجاوز الأخطار التي تحيطُ بهم.",
                    "	بناءُ الإنسان بناءً متكاملًا يساهم في تحقيقِ نهضةِ مجتمعية وبناء حضارة سامية.",
                    "	إعدادُ الفرد واكتشاف مواهبه وبناء شخصيةٍ شامخةٍ ذات إرادة قوية وتزويده بالمهارات الذاتيةِ التي تساعده على الإبداع.",
                    "	إنشاء شبكة من العلاقات الإجتماعية والتواصل بين الشبابِ المقدسي الطموح.",
                  ].map((goal, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-linear-to-br from-accent to-primary flex items-center justify-center shrink-0 mt-0.5">
                        <span className="text-white text-sm font-bold">
                          {index + 1}
                        </span>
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
    </>
  );
}
