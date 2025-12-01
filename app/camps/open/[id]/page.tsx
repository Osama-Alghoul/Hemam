import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar, MapPin, Users, Clock, Award } from "lucide-react";
import { use } from "react";
import Breadcrumbs from "@/components/ui/breadcrumb";
import Image from "next/image";

export default function CampDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "الصفحة الرئيسية", path: "/" },
          { label: "الأنشطة", path: "/programs" },
          { label: "المخيمات", path: "/camps" },
          { label: "الملهمون الطامحون", path: `/camps/${id}` },
        ]}
      />
      {/* Hero Image */}
      <section className="py-0">
        <div className="container mx-auto px-4">
          <div className="aspect-21/9 bg-linear-to-br from-accent/20 to-primary/20 rounded-3xl overflow-hidden">
            <Image
              src="/camps/camp1.jpeg"
              alt="الملهمون الطامحون 2"
              className="w-full h-full object-cover"
              width={400}
              height={300}
            />
          </div>
        </div>
      </section>

      {/* Camp Details Tabs */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <h1 className="md:text-4xl text-3xl font-bold mb-8">
              الملهمون الطامحون 2
            </h1>
            <Button className="bg-green-400">
              للتسجيل عبر
              <Image
                src="/whatsapp.svg"
                alt="whatsapp"
                width={20}
                height={20}
              />
            </Button>
            <Tabs defaultValue="details" className="w-full mt-5">
              <TabsList className="w-full justify-start mb-8 bg-muted rounded-full p-2">
                <TabsTrigger value="details" className="rounded-full px-6 py-3">
                  التفاصيل
                </TabsTrigger>
                <TabsTrigger value="activities" className="rounded-full px-6 py-3">
                  الأنشطة
                </TabsTrigger>
                <TabsTrigger value="photos" className="rounded-full px-6 py-3">
                  الصور
                </TabsTrigger>
              </TabsList>

              <TabsContent value="details" className="space-y-8">
                <Card className="rounded-3xl" dir="rtl">
                  <CardContent className="p-8">
                    <h2 className="text-2xl font-bold mb-6">معلومات المخيم</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-full bg-linear-to-br from-accent to-primary flex items-center justify-center shrink-0">
                          <Calendar className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">
                            التاريخ
                          </p>
                          <p className="font-bold text-lg">15-20 يناير 2025</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-full bg-linear-to-br from-accent to-primary flex items-center justify-center shrink-0">
                          <MapPin className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">
                            الموقع
                          </p>
                          <p className="font-bold text-lg">القدس - فلسطين</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-full bg-linear-to-br from-accent to-primary flex items-center justify-center shrink-0">
                          <Users className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">السعة</p>
                          <p className="font-bold text-lg">50 مشارك</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-full bg-linear-to-br from-accent to-primary flex items-center justify-center shrink-0">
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

                <Card className="rounded-3xl" dir="rtl">
                  <CardContent className="p-8">
                    <h2 className="text-2xl font-bold mb-4">عن المخيم</h2>
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      مخيم برنامج صيف 2025مـ - 1446هـ هو برنامج تدريبي متكامل
                      يهدف إلى تطوير مهارات القيادة والتخطيط لدى الشباب من خلال
                      ورش عمل تفاعلية وأنشطة عملية.
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      يتضمن المخيم مجموعة من المحاور الأساسية في القيادة والعمل
                      الجماعي والتخطيط الاستراتيجي، مع تطبيقات عملية ومشاريع
                      جماعية.
                    </p>
                  </CardContent>
                </Card>

                <Card className="rounded-3xl" dir="rtl">
                  <CardContent className="p-8">
                    <h2 className="text-2xl font-bold mb-6">ماذا ستتعلم؟</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {[
                        "أساسيات القيادة الفعالة",
                        "مهارات التخطيط الاستراتيجي",
                        "إدارة الفرق والعمل الجماعي",
                        "مهارات التواصل والإقناع",
                        "حل المشكلات واتخاذ القرارات",
                        "بناء الثقة بالنفس",
                      ].map((skill, index) => (
                        <div key={index} className="flex items-center gap-3">
                          <Award className="h-5 w-5 text-primary shrink-0" />
                          <span className="text-muted-foreground">{skill}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="activities" className="space-y-6">
                <Card className="rounded-3xl" dir="rtl">
                  <CardContent className="p-8">
                    <h2 className="text-2xl font-bold mb-6">
                      الأنشطة والبرنامج
                    </h2>
                    <div className="space-y-4">
                      {[
                        {
                          day: "اليوم الأول",
                          activity: "استقبال المشاركين وجلسة افتتاحية",
                        },
                        {
                          day: "اليوم الثاني",
                          activity: "ورشة عمل: أساسيات القيادة",
                        },
                        {
                          day: "اليوم الثالث",
                          activity: "تدريب عملي: العمل الجماعي",
                        },
                        { day: "اليوم الرابع", activity: "مشروع جماعي تطبيقي" },
                        {
                          day: "اليوم الخامس",
                          activity: "ورشة عمل: التخطيط الاستراتيجي",
                        },
                        {
                          day: "اليوم السادس",
                          activity: "عرض المشاريع والحفل الختامي",
                        },
                      ].map((item, index) => (
                        <div
                          key={index}
                          className="flex items-start gap-4 p-4 bg-muted/50 rounded-2xl"
                        >
                          <div className="w-10 h-10 rounded-full bg-linear-to-br from-accent to-primary flex items-center justify-center shrink-0 text-white font-bold">
                            {index + 1}
                          </div>
                          <div>
                            <p className="font-bold">{item.day}</p>
                            <p className="text-muted-foreground">
                              {item.activity}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="photos" className="space-y-6">
                <Card className="rounded-3xl" dir="rtl">
                  <CardContent className="p-8">
                    <h2 className="text-2xl font-bold mb-6">معرض الصور</h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {[1, 2, 3, 4, 5, 6].map((photo) => (
                        <div
                          key={photo}
                          className="aspect-square bg-linear-to-br from-accent/20 to-primary/20 rounded-2xl overflow-hidden cursor-pointer hover:scale-105 transition-transform"
                        >
                          <Image
                            src={`/camp-activity-.jpg?height=300&width=300&query=camp+activity+${photo}`}
                            alt={`صورة ${photo}`}
                            className="w-full h-full object-cover"
                            height={200}
                            width={200}
                          />
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </section>
    </>
  );
}
