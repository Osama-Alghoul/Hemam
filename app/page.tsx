import Hero from "@/components/HomePage/hero";
import VideoIntro from "@/components/HomePage/videoIntro";
import Goals from "@/components/HomePage/goals";
import Achievements from "@/components/HomePage/achivments";
import ProjectsSlider from "@/components/HomePage/projectsSlider";
import Trainers from "@/components/HomePage/trainers";
import Partners from "@/components/HomePage/partners";
import Contact from "@/components/HomePage/contact";
import Donation from "@/components/HomePage/dontations";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      <VideoIntro />
      <Goals />
      <Achievements />
      <ProjectsSlider />
      <Trainers />
      <Partners />
      <Contact />
      <Donation />
      <Footer />
    </>
  );
}
