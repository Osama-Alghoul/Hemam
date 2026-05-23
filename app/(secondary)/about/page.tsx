import { Card, CardContent } from "@/components/ui/card";
import { Target, Eye, Heart } from "lucide-react";
import Breadcrumb from "@/components/ui/breadcrumb";
import HeroBanner from "@/components/ui/heroBanner";
import { Metadata } from "next";
import { GoalsGuestResponse } from "@/types/golas";

const API_BASE = process.env.BASE_API_URL || process.env.NEXT_PUBLIC_API || "";

// Added explicit return type to the fetcher function
async function getAboutSections(): Promise<GoalsGuestResponse> {
  try {
    const response = await fetch(`${API_BASE}/api/v1/goals`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
    });
    if (!response.ok)
      return { success: false, message: "Fetch failed", data: [] };
    return response.json();
  } catch (error) {
    console.error("Error fetching about sections:", error);
    return { success: false, message: "Error caught", data: [] };
  }
}

export const metadata: Metadata = {
  title: "من نحن - مركز همم",
  description: "تعرف على مركز همم ورؤيته ورسالته",
};

export default async function AboutPage() {
  // Fetch data directly from the endpoint
  const apiResponse = await getAboutSections();

  // Safely extract the goals list array from the response data wrapper
  const goalsList = apiResponse?.data || [];

  return (
    <>
      <HeroBanner title="عن همم" subtitle=" جيل يسمو وأحلام تشرق" />
      <Breadcrumb
        items={[
          { label: "الصفحة الرئيسية", path: "/" },
          { label: "عن همم", path: "/about" },
        ]}
      />

      {/* About Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-12">
            {/* خاطرة التأسيس */}
            <Card className="rounded-3xl">
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold mb-6">خاطرة التأسيس</h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                  من بين ركام العتمةِ ينبثقُ النور، ومن وحيِ الألمِ يُشرق الأمل.
                  بدأت مسيرةُ وفكرة هِمم في التأسيس في أواخر عام 2018 بشهر 11
                  خاصةً لإقامةِ مُلتقىً شبابيٍ يرفعُ من كفاءةِ الشباب ويهتم
                  برعايةِ الموهوبين وبناء الشخصيات القيادية الفعّالة التي يُرى
                  ثمرها وخيرها في المجتمعات، في ظلِّ الظروفِ التي نعيشها في بيت
                  المقدس ونُدرة المؤسسات التي تُعنى بهذا الشأن، دون انتماءٍ لأي
                  حزبٍ أو لونٍ سياسيٍ فاتحةً أبوابها لجميع شبابِ ورواد القدس.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  نؤمن بأن الشباب هم ركيزة المستقبل وأن الاستثمار فيهم هو الطريق
                  لبناء مجتمع واعٍ ومتطور.
                </p>
              </CardContent>
            </Card>

            {/* Grid Sections */}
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

            {/* أهدافنا */}
            <Card className="rounded-3xl">
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold mb-6">أهدافنا</h2>
                <div className="space-y-4">
                  {goalsList.length > 0
                    ? goalsList.map((goal, index) => (
                        <div
                          key={goal.id || index}
                          className="flex items-start gap-3"
                        >
                          <div className="w-6 h-6 rounded-full bg-linear-to-br from-accent to-primary flex items-center justify-center shrink-0 mt-0.5">
                            <span className="text-white text-sm font-bold">
                              {index + 1}
                            </span>
                          </div>
                          <p className="text-lg text-muted-foreground">
                            {goal.text}
                          </p>
                        </div>
                      ))
                    : [
                        " دعمُ الشبابِ بالمهارات والإمكانيات المستطاع تقديمها وتوجيه الإنفعالات السلوكية لتمكينهم من تجاوز الأخطار التي تحيطُ بهم.",
                        " بناءُ الإنسان بناءً متكاملًا يساهم في تحقيقِ نهضةِ مجتمعية وبناء حضارة سامية.",
                        " إعدادُ الفرد واكتشاف مواهبه وبناء شخصيةٍ شامخةٍ ذات إرادة قوية وتزويده بالمهارات الذاتيةِ التي تساعده على الإبداع.",
                        " إنشاء شبكة من العلاقات الإجتماعية والتواصل بين الشبابِ المقدسي الطموح.",
                      ].map((goal, index) => (
                        <div key={goal} className="flex items-start gap-3">
                          <div className="w-6 h-6 rounded-full bg-linear-to-br from-accent to-primary flex items-center justify-center shrink-0 mt-0.5">
                            <span className="text-white text-sm font-bold">
                              {index + 1}
                            </span>
                          </div>
                          <p className="text-lg text-muted-foreground">
                            {goal}
                          </p>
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
