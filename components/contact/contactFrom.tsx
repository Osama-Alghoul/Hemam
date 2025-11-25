import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";

export default function ContactFrom() {
  return (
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
  );
}
