import Breadcrumb from "@/components/ui/breadcrumb";
import EditableHeroBanner from "@/components/editable/editable-hero-banner";
import Info from "@/components/contact/info";
import ContactFrom from "@/components/contact/contactFrom";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "اتصل بنا - مركز همم",
  description: "تواصل مع فريق مركز همم",
};

export default function ContactPage() {
  return (
    <>
      <EditableHeroBanner
        k="contact" title="تواصل معنا" subtitle="نسعد بتواصلك معنا في أي وقت" />

      <Breadcrumb
        items={[
          { label: "الصفحة الرئيسية", path: "/" },
          { label: "تواصل معنا", path: "/contact" },
        ]}
      />
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Info />

            <div className="lg:col-span-2">
              <ContactFrom />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
