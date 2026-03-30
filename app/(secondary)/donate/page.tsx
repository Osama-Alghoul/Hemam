import Breadcrumb from "@/components/ui/breadcrumb";
import HeroBanner from "@/components/ui/heroBanner";
import DonationForm from "@/components/donation/donationForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "تبرع - مركز همم",
  description: "ساهم في دعم مشاريع وبرامج مركز همم",
};

export default function DonatePage() {
  const amounts = [100, 250, 500, 1000];

  return (
    <>
      <HeroBanner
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
      <DonationForm />
    </>
  );
}
