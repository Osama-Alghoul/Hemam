import Breadcrumb from "@/components/ui/breadcrumb";
import EditableHeroBanner from "@/components/editable/editable-hero-banner";
import DonationForm from "@/components/donation/donationForm";
import { Metadata } from "next";
import { EditableText } from "@/components/editable/editable-text";

export const metadata: Metadata = {
  title: "تبرع - مركز همم",
  description: "ساهم في دعم مشاريع وبرامج مركز همم",
};

export default function DonatePage() {
  return (
    <>
      <EditableHeroBanner
        k="donate"
        title="ساهم معنا"
        subtitle="تبرعك يساهم في بناء جيل واعٍ ومتميز"
      />
      <Breadcrumb
        items={[
          { label: "الصفحة الرئيسية", path: "/" },
          { label: "التبرع", path: "/donate" },
        ]}
      />

      {/* Donation Form */}
      <DonationForm
        title={
          <EditableText k="donate.form_title" as="h2" className="text-2xl font-bold mb-6 text-center">
            نموذج التبرع
          </EditableText>
        }
        note={
          <EditableText k="donate.note" as="p" className="text-sm text-muted-foreground text-center">
            هذا نموذج توضيحي. سيتم التواصل معك لإتمام التبرع.
          </EditableText>
        }
      />
    </>
  );
}
