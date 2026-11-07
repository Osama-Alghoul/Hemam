"use client";
import { useState } from "react";

import { Heart } from "lucide-react";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import toast from "react-hot-toast";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Label } from "../ui/label";
import { useForm, Controller } from "react-hook-form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";

import { submitDonation } from "@/lib/api";

/** `title`/`note` let the (server) donate page pass in editable texts. */
export default function DonationForm({
  title,
  note,
}: {
  title?: React.ReactNode;
  note?: React.ReactNode;
}) {
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, control, reset } = useForm();

  const onSubmit = async (data: any) => {
    setLoading(true);
    try {
      const response = await submitDonation(data);
      if (response.ok) {
        toast.success("تم إرسال طلب التبرع بنجاح. سنقوم بالتواصل معك قريباً.");
        reset();
      } else {
        const errorData = await response.json();
        toast.error(errorData.message || "حدث خطأ ما، يرجى المحاولة مرة أخرى.");
      }
    } catch (error) {
      toast.error("حدث خطأ في الاتصال بالخادم.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <Card className="rounded-3xl">
            <CardContent className="p-8">
              {title ?? (
                <h2 className="text-2xl font-bold mb-6 text-center">
                  نموذج التبرع
                </h2>
              )}
              <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label className="block text-sm font-medium mb-2">
                      الاسم الكامل
                    </Label>
                    <Input
                      type="text"
                      className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                      placeholder="اسمك الكامل"
                      {...register("full_name")}
                    />
                  </div>
                  <div>
                    <Label className="block text-sm font-medium mb-2">
                      رقم الجوال مع مقدمة الدولة
                    </Label>
                    <Input
                      type="tel"
                      className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                      placeholder="+972 50 123 4567"
                      {...register("phone")}
                    />
                  </div>
                </div>
                <div>
                  <Label className="block text-sm font-medium mb-2">
                    الدولة
                  </Label>
                  <Input
                    className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                    placeholder="اسم الدولة"
                    {...register("country")}
                  />
                </div>

                <div>
                  <Label className="block text-sm font-medium mb-2">
                    البريد الإلكتروني
                  </Label>
                  <Input
                    type="email"
                    className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                    placeholder="email@example.com"
                    {...register("email")}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label className="block text-sm font-medium mb-2">
                      مبلغ التبرع
                    </Label>
                    <Input
                      type="number"
                      className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                      placeholder="ما هو مبلغ التبرع؟"
                      {...register("amount")}
                    />
                  </div>
                  <div>
                    <Label className="block text-sm font-medium mb-2">
                      العملة
                    </Label>
                    <Controller
                      name="currency"
                      control={control}
                      defaultValue="ILS"
                      render={({ field }) => (
                        <Select
                          onValueChange={field.onChange}
                          value={field.value}
                        >
                          <SelectTrigger className="w-full px-4 py-3 rounded-xl border border-input bg-background">
                            <SelectValue placeholder="اختر العملة" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="ILS">شيكل اسرائيلي</SelectItem>
                            <SelectItem value="USD">دولار امريكي</SelectItem>
                            <SelectItem value="EUR">يورو اوروبي</SelectItem>
                            <SelectItem value="TRY">ليرة تركية</SelectItem>
                          </SelectContent>
                        </Select>
                      )}
                    />
                  </div>
                </div>

                <div>
                  <Label className="block text-sm font-medium mb-2">
                    رسالة (اختياري)
                  </Label>
                  <Textarea
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                    placeholder="اكتب رسالة للفريق..."
                    {...register("message")}
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  disabled={loading}
                  className="w-full rounded-full bg-linear-to-r from-secondary to-primary text-white font-bold"
                >
                  <Heart className="ml-2 h-5 w-5" />
                  {loading ? "جاري الإرسال..." : "تبرع الآن"}
                </Button>

                {note ?? (
                  <p className="text-sm text-muted-foreground text-center">
                    هذا نموذج توضيحي. سيتم التواصل معك لإتمام التبرع.
                  </p>
                )}
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
