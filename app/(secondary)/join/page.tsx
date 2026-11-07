import Breadcrumb from "@/components/ui/breadcrumb";
import EditableHeroBanner from "@/components/editable/editable-hero-banner";
import JoinForm from "@/components/join/joinForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "انضم إلينا - مركز همم",
  description: "انضم لفريق عمل مركز همم أو كمتطوع",
};

export default function JoinPage() {
  return (
    <>
      <EditableHeroBanner
        k="join"
        title="انضم إلى فريقنا"
        subtitle="كن جزءاً من رحلة بناء جيل واعٍ ومتميز"
      />
      <Breadcrumb
        items={[
          { label: "الصفحة الرئيسية", path: "/" },
          { label: "انضم كمدرب", path: "/join" },
        ]}
      />
      <JoinForm />
    </>
  );
}
