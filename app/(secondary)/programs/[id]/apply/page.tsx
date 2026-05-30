"use client";

import { use, useEffect, useState } from "react";
import Breadcrumbs from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import HeroBanner from "@/components/ui/heroBanner";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { toast } from "react-hot-toast";
import { Label } from "@/components/ui/label";
import { getProgram, submitActivityRequest } from "@/lib/api";
import { Loader2 } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Controller } from "react-hook-form";

export default function ApplyPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [program, setProgram] = useState<any>({});
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    async function fetchProgram() {
      try {
        const data = await getProgram(id);
        const program = data.data || data;
        setProgram(program);
      } catch (error) {
        toast.error("حدث خطأ غير متوقع.");
      } finally {
        setFetching(false);
      }
    }
    fetchProgram();
  }, [id]);

  const onSubmit = async (data: any) => {
    setLoading(true);
    try {
      await submitActivityRequest({
        ...data,
        activity_id: id,
        email: data.email || "no-email@provided.com", // Add dummy email if not requested but required by backend or add email field
      });
      toast.success("تم التسجيل بنجاح");
    } catch (error) {
      toast.error("حدث خطأ غير متوقع.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <HeroBanner
        title={fetching ? "سجل الان" : `سجل الان - ${program?.title?.ar}`}
        subtitle="سيتم التواصل معك بعد اتمام التسجيل"
      />
      <Breadcrumbs
        items={[
          { label: "الصفحة الرئيسية", path: "/" },
          { label: "البرامج", path: "/programs" },
          { label: "التسجيل", path: "" },
        ]}
      />
      {/* Google Form */}
      <div className="container mx-auto py-10">
        {/* You can display a title here if needed */}
        {/* {fetching ? (
          <p className="text-center">جار التحميل...</p>
        ) : (
          <p className="text-center text-muted-foreground">املأ النموذج التالي للتسجيل في برنامج: {programName}</p>
        )} */}

        <div className="mt-6 w-full max-w-4xl mx-auto bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          {program?.formUrl || program?.form_url ? (
            fetching ? (
              <div className="h-96 flex items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : (
              <iframe
                key={id} // Force remount if ID changes (optional, but good for caching)
                src={`${program?.formUrl || program?.form_url}?view=embed`}
                className="w-full h-300 border-none"
                style={{
                  scrollbarWidth: "thin",
                }}
                title="نموذج التسجيل"
                allowFullScreen
                loading="lazy"
              />
            )
          ) : (
            <div className="h-96 flex items-center justify-center">
              <p className="text-center text-muted-foreground">
                لا يوجد نموذج تسجيل متاح حالياً
              </p>
            </div>
          )}
        </div>
      </div>
      {/* <form
        onSubmit={handleSubmit(onSubmit)}
        className="container mx-auto py-10 space-y-4 max-w-lg bg-white p-8 rounded-2xl shadow-sm border border-slate-100"
      >
        <div className="space-y-2">
          <Label htmlFor="programName">اسم البرنامج</Label>
          <Input
            id="programName"
            readOnly
            value={fetching ? "جار التحميل..." : programName}
            className="bg-slate-50"
            disabled
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="name">الاسم الثلاثي</Label>
          <Input
            {...register("name", { required: true })}
            placeholder="الاسم الكامل"
          />
          {errors.name && <p className="text-red-500 text-sm">الاسم مطلوب</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="age">العمر</Label>
          <Input
            {...register("age", { required: true })}
            type="number"
            placeholder="العمر"
          />
          {errors.age && <p className="text-red-500 text-sm">العمر مطلوب</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="gender">الجنس</Label>
          <Controller
            name="gender"
            control={control}
            rules={{ required: true }}
            render={({ field }) => (
              <Select onValueChange={field.onChange} value={field.value}>
                <SelectTrigger>
                  <SelectValue placeholder="اختر الجنس" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">ذكر</SelectItem>
                  <SelectItem value="female">أنثى</SelectItem>
                </SelectContent>
              </Select>
            )}
          />
          {errors.gender && <p className="text-red-500 text-sm">الجنس مطلوب</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone">رقم الجوال</Label>
          <Input
            {...register("phone", { required: true })}
            placeholder="رقم الجوال"
          />
          {errors.phone && (
            <p className="text-red-500 text-sm">رقم الجوال مطلوب</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">البريد الإلكتروني (اختياري)</Label>
          <Input
            {...register("email")}
            type="email"
            placeholder="email@example.com"
          />
        </div>

        <Button type="submit" className="w-full mt-4" disabled={loading}>
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              جار الإرسال...
            </>
          ) : (
            "تأكيد التسجيل"
          )}
        </Button>
      </form> */}
    </>
  );
}
