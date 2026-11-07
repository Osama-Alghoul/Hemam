import { Card, CardContent } from "@/components/ui/card";
import Breadcrumb from "@/components/ui/breadcrumb";
import EditableHeroBanner from "@/components/editable/editable-hero-banner";
import Form from "./form";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "استشارة خبير - مركز همم",
  description: "احجز جلسة استشارية مع خبراء مركز همم",
};

export default function ExpertPage() {
  return (
    <>
      <EditableHeroBanner
        k="expert"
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
                <Form />
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </>
  );
}
