"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ExpertFrom } from "@/types/expert-form";
import { useState } from "react";
import toast from "react-hot-toast";

export default function Form() {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<ExpertFrom>({
    name: "",
    whatsapp: "",
    consultation_type: "",
    consultation_details: "",
    notes: "",
  });
  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      setLoading(true);
      console.log(formData);
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API}/api/guest/expert`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        },
      );

      const result = await response.json();

      if (response.ok) {
        toast.success(result.message);
        setFormData({
          name: "",
          whatsapp: "",
          consultation_type: "",
          consultation_details: "",
          notes: "",
        });
      } else {
        toast.error(result.message || "Submission failed.");
      }
    } catch (error) {
      toast.error("حدث خطأ غير متوقع.");
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      <form className="space-y-6" onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium mb-2">الاسم</label>
            <Input
              type="text"
              name="name"
              className="w-full px-4 py-3 rounded-xl border border-input bg-background"
              placeholder="أدخل اسمك الكامل"
              required
              value={formData.name}
              onChange={handleInputChange}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">
              رقم الواتساب (مع مقدمة الدولة){" "}
            </label>
            <Input
              type="text"
              className="w-full px-4 py-3 rounded-xl border border-input bg-background"
              placeholder="+972 50 123 4567"
              name="whatsapp"
              value={formData.whatsapp}
              required
              onChange={handleInputChange}
              pattern="\+?[0-9]{10,15}"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">
            نوع الاستشارة
          </label>
          <select
            className="w-full px-4 py-3 rounded-xl border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/30"
            name="consultation_type"
            value={formData.consultation_type}
            onChange={handleInputChange}
            required
          >
            <option value="">اختر نوع الاستشارة</option>
            <option value="educational">استشارة تربوية</option>
            <option value="management">استشارة إدارية</option>
            <option value="leadership">استشارة قيادية</option>
            <option value="personal">استشارة شخصية</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">
            اكتب الاستشاره
          </label>
          <Textarea
            rows={5}
            name="consultation_details"
            className="w-full px-4 py-3 rounded-xl border border-input bg-background"
            placeholder="اشرح بالتفصيل ما تحتاج استشارة بشأنه..."
            value={formData.consultation_details}
            required
            onChange={(e) =>
              setFormData((p) => ({
                ...p,
                [e.target.name]: e.target.value,
              }))
            }
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">أي ملاحظات</label>
          <Input
            type="text"
            className="w-full px-4 py-3 rounded-xl border border-input bg-background"
            placeholder="اكتب ملاحظك"
            value={formData.notes}
            name="notes"
            onChange={handleInputChange}
          />
        </div>

        <Button
          type="submit"
          size="lg"
          className="w-full rounded-full bg-linear-to-r from-secondary to-primary text-white font-bold"
          disabled={loading}
        >
          {loading ? "جار ارسال الطلب" : "إرسال الطلب"}
        </Button>
      </form>
    </>
  );
}
