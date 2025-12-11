"use client";

import { type ContactFrom } from "@/types/contact-form";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { Facebook, Youtube, Instagram } from "lucide-react";
import { useState } from "react";
import toast, { Toaster } from 'react-hot-toast';

export default function ContactFrom() {
  const [formData, setFormData] = useState<ContactFrom>({
    name: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setStatus("");

    try {
      const response = await fetch("/api/guest/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok) {
        setStatus(`✅ ${result.message}`);
        toast.success(result.message);
        setFormData({
          name: "",
          phone: "",
          email: "",
          subject: "",
          message: "",
        });
      } else {
        setStatus(`❌ ${result.message || "Submission failed."}`);
        toast.error(result.message || "Submission failed.");
      }
    } catch (error) {
      // 4. Handle network or unexpected errors
      setStatus("❌ An unexpected error occurred. Please try again.");
      toast.error("حدث خطأ غير متوقع.");
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <>
      <Toaster />
      <Card className="rounded-3xl">
        <CardContent className="p-8">
          <h2 className="text-2xl font-bold mb-6">أرسل لنا رسالة</h2>
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">الاسم</label>
                <input
                  type="text"
                  name="name"
                  value={formData?.name}
                  onChange={(e) => {
                    setFormData({
                      ...formData,
                      name: e.target.value,
                    });
                  }}
                  className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                  placeholder="اسمك الكامل"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  رقم الجوال
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData?.phone}
                  onChange={(e) => {
                    setFormData({
                      ...formData,
                      phone: e.target.value,
                    });
                  }}
                  className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                  placeholder="+972 50 123 4567"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">
                البريد الإلكتروني
              </label>
              <input
                type="email"
                name="email"
                value={formData?.email}
                onChange={(e) => {
                  setFormData({
                    ...formData,
                    email: e.target.value,
                  });
                }}
                className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                placeholder="email@example.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">الموضوع</label>
              <input
                type="text"
                name="subject"
                value={formData?.subject}
                onChange={(e) => {
                  setFormData({
                    ...formData,
                    subject: e.target.value,
                  });
                }}
                className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                placeholder="عن ماذا تريد التحدث؟"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">الرسالة</label>
              <textarea
                rows={6}
                name="message"
                value={formData?.message}
                onChange={(e) => {
                  setFormData({
                    ...formData,
                    message: e.target.value,
                  });
                }}
                className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                placeholder="اكتب رسالتك هنا..."
              />
            </div>
            <Button
              type="submit"
              size="lg"
              className="w-full rounded-full bg-linear-to-r from-secondary to-primary text-white font-bold"
              disabled={isLoading}
            >
              {isLoading ? "جاري الارسال..." : "ارسل"}
            </Button>
          </form>
        </CardContent>
      </Card>
      <br />
      <Card className="rounded-3xl bg-linear-to-br from-accent/10 to-primary/10">
        <CardContent className="p-6 flex gap-4 justify-center">
          <h3 className="font-bold text-lg mb-4">تابعنا على</h3>
          <div className="flex gap-3">
            <a
              href="https://www.facebook.com/rowwad.himam"
              target="_blank"
              className="w-10 h-10 rounded-full bg-linear-to-br from-accent to-primary flex items-center justify-center hover:opacity-80 transition-opacity"
            >
              <Facebook className="h-5 w-5 text-white" />
            </a>
            <a
              href="https://www.instagram.com/rowwad.himam/"
              target="_blank"
              className="w-10 h-10 rounded-full bg-linear-to-br from-accent to-primary flex items-center justify-center hover:opacity-80 transition-opacity"
            >
              <Instagram className="h-5 w-5 text-white" />
            </a>
            <a
              href="https://www.youtube.com/channel/UC951WVOa09tYJCAQ31CbqSQ"
              target="_blank"
              className="w-10 h-10 rounded-full bg-linear-to-br from-accent to-primary flex items-center justify-center hover:opacity-80 transition-opacity"
            >
              <Youtube className="h-5 w-5 text-white" />
            </a>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
