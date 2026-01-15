import Hero from "@/components/HomePage/hero";
import VideoIntro from "@/components/HomePage/videoIntro";
import Goals from "@/components/HomePage/goals";
import Achievements from "@/components/HomePage/achivments";
import Trainers from "@/components/HomePage/trainers";
import Partners from "@/components/HomePage/partners";
import Contact from "@/components/HomePage/contact";
import Donation from "@/components/HomePage/dontations";
import Map from "@/components/HomePage/map";
import { Navbar } from "@/components/navbar";
import Footer from "@/components/footer";
import WhatsAppBtn from "@/components/WAbtn";
import News from "@/components/HomePage/news";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "مركز همم - الرئيسية",
  description: "الصفحة الرئيسية لمركز همم لتطوير الشباب والبرامج التعليمية",
  keywords: [
    "همم",
    "مركز همم",
    "مركز همم القدس",
    "مركز تربوي في القدس",
    "مركز تربوي",
    "مركز تربوي Jerusalem",
    "رواد الهمم",
    "مركز رواد الهمم",
  ],
};

export default function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      <VideoIntro />
      <News />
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
