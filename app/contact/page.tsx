import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
} from "lucide-react";
import Breadcrumb from "@/components/ui/breadcrumb";
import HeroBanner from "@/components/ui/heroBanner";
import Info from "@/components/contact/info";
import ContactFrom from "@/components/contact/contactFrom";

export default function ContactPage() {
  return (
    <>
      <HeroBanner title="تواصل معنا" subtitle="نسعد بتواصلك معنا في أي وقت" />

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
              <iframe
                style={{ border: 0 }}
                className="w-full h-60 rounded-3xl pt-3"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                src="https://maps.google.com/maps?q=31.771222,35.227111&t=&z=15&ie=UTF8&iwloc=&output=embed"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
