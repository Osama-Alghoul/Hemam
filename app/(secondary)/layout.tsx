import type { Metadata } from "next";
import { SiteNavbar } from "@/components/site-navbar";
import Footer from "@/components/footer";

export const metadata: Metadata = {
  title: "مركز همم - Himam Center",
  description: "منظمة همم لتطوير الشباب والبرامج التعليمية والمخيمات",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <SiteNavbar />
      {children}
      <Footer />
    </>
  );
}
