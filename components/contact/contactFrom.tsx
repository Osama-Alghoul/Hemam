import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { Facebook, Youtube, Instagram } from "lucide-react";

export default function ContactFrom() {
  return (
    <>
      <Card className="rounded-3xl">
        <CardContent className="p-8">
          <h2 className="text-2xl font-bold mb-6">أرسل لنا رسالة</h2>
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">الاسم</label>
                <input
                  type="text"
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
                className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                placeholder="email@example.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">الموضوع</label>
              <input
                type="text"
                className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                placeholder="عن ماذا تريد التحدث؟"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">الرسالة</label>
              <textarea
                rows={6}
                className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                placeholder="اكتب رسالتك هنا..."
              />
            </div>
            <Button
              type="submit"
              size="lg"
              className="w-full rounded-full bg-linear-to-r from-secondary to-primary text-white font-bold"
            >
              إرسال الرسالة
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
