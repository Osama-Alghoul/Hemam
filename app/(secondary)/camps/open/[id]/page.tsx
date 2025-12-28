import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar, MapPin, Users, Clock, Award } from "lucide-react";
import Breadcrumbs from "@/components/ui/breadcrumb";
import Image from "next/image";
import { type CampDetailsProps } from "@/types/Camps";

export default async function CampDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const { id } = await params;
  console.log(id);

  const NEXT_URL = process.env.NEXT_PUBLIC_API;

  const res = await fetch(`${NEXT_URL}/api/v1/camps/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    if (res.status === 404) {
      return (
        <div className="container mx-auto py-20 text-center">
          <h1 className="text-2xl font-bold">المخيم غير موجود</h1>
        </div>
      );
    }
    return (
      <div className="container mx-auto py-20 text-center">
        <h1 className="text-2xl font-bold">حدث خطأ أثناء جلب البيانات</h1>
      </div>
    );
  }

  const camp: CampDetailsProps = await res.json();

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "الصفحة الرئيسية", path: "/" },
          { label: "الأنشطة", path: "/programs" },
          { label: "المخيمات", path: "/camps" },
          { label: `${camp.data.title}`, path: `/camps/${id}` },
        ]}
      />
      {/* Hero Image */}
      <section className="py-0">
        <div className="container mx-auto px-4">
          <div className="aspect-21/9 bg-linear-to-br from-accent/20 to-primary/20 rounded-3xl overflow-hidden">
            <Image
              src={camp.data.main_image}
              alt={camp.data.title}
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
              {camp.data.title}
            </h1>
            <Button className="bg-primary text-white hover:bg-primary/90">
              سجل الان
            </Button>
            <Tabs defaultValue="details" className="w-full mt-5">
              <TabsList className="w-full justify-start mb-8 bg-muted rounded-full p-2">
                <TabsTrigger value="details" className="rounded-full px-6 py-3">
                  التفاصيل
                </TabsTrigger>
                <TabsTrigger
                  value="activities"
                  className="rounded-full px-6 py-3"
                >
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
                          <p className="font-bold text-lg">
                            {camp.data.info.start_date}
                          </p>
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
                          <p className="font-bold text-lg">
                            {camp.data.info.locations.join(", ")}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-full bg-linear-to-br from-accent to-primary flex items-center justify-center shrink-0">
                          <Users className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">السعة</p>
                          <p className="font-bold text-lg">
                            {camp.data.info.capacity} مشارك
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-full bg-linear-to-br from-accent to-primary flex items-center justify-center shrink-0">
                          <Clock className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">المدة</p>
                          <p className="font-bold text-lg">
                            {camp.data.info.duration} أيام
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="rounded-3xl" dir="rtl">
                  <CardContent className="p-8">
                    <h2 className="text-2xl font-bold mb-4">عن المخيم</h2>
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      {camp.data.about}
                    </p>
                  </CardContent>
                </Card>

                <Card className="rounded-3xl" dir="rtl">
                  <CardContent className="p-8">
                    <h2 className="text-2xl font-bold mb-6">ماذا ستتعلم؟</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {camp.data.learnings.map((skill, index) => (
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
                      {camp.data.activities.map((item, index) => (
                        <div
                          key={index}
                          className="flex items-start gap-4 p-4 bg-muted/50 rounded-2xl"
                        >
                          <div className="w-10 h-10 rounded-full bg-linear-to-br from-accent to-primary flex items-center justify-center shrink-0 text-white font-bold">
                            {index + 1}
                          </div>
                          <div>
                            <p className="font-bold">{item.title}</p>
                            <p className="text-muted-foreground">
                              {item.description}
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
                      {camp.data.images.map((photo) => (
                        <div
                          key={photo}
                          className="aspect-square bg-linear-to-br from-accent/20 to-primary/20 rounded-2xl overflow-hidden cursor-pointer hover:scale-105 transition-transform"
                        >
                          <Image
                            src={photo}
                            alt={`صورة`}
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
