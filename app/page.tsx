import Hero from "@/components/HomePage/hero";
import VideoIntro from "@/components/HomePage/videoIntro";
import Goals from "@/components/HomePage/goals";
import Achievements from "@/components/HomePage/achivments";
import Trainers from "@/components/HomePage/trainers";
import Partners from "@/components/HomePage/partners";
import Contact from "@/components/HomePage/contact";
import Donation from "@/components/HomePage/dontations";
import Map from "@/components/HomePage/map";
import { SiteNavbar } from "@/components/site-navbar";
import { EditableText } from "@/components/editable/editable-text";
import { AdminShortcut } from "@/components/editable/admin-shortcut";
import Footer from "@/components/footer";
import WhatsAppBtn from "@/components/WAbtn";
import News from "@/components/HomePage/news";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "مركز همم - الرئيسية",
  description: "الصفحة الرئيسية لمركز همم لتطوير الشباب والبرامج التعليمية",
};

export default function HomePage() {
  return (
    <>
      <SiteNavbar />
      <Hero />
      <VideoIntro />
      <News
        title={
          <>
            <EditableText
              k="home.news.title"
              as="h2"
              className="text-4xl font-bold text-center mb-12"
            >
              أخبارنا
            </EditableText>
            <AdminShortcut href="/admin/news" label="إدارة الأخبار في لوحة التحكم" variant="inline" />
          </>
        }
      />
      <Goals />
      <Achievements />
      <Map />
      <Trainers />
      <Partners />
      <Contact />
      <Donation />
      <Footer />
      <WhatsAppBtn />
    </>
  );
}
