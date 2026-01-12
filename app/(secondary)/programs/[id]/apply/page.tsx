"use client";

import { use } from "react";
import Breadcrumbs from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import HeroBanner from "@/components/ui/heroBanner";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { toast } from "react-hot-toast";
import { Label } from "@/components/ui/label";

export default function ApplyPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data: any) => {
    console.log("Form Data:", data, "Id:", id);
    toast.success("تم التسجيل بنجاح");
  };

  return (
    <>
      <HeroBanner
        title="سجل الان"
        subtitle="سيتم التواصل معك بعد اتمام التسجيل"
      />
      <Breadcrumbs
        items={[
          { label: "الصفحة الرئيسية", path: "/" },
          { label: "البرامج", path: "/programs" },
          { label: "التسجيل", path: "" },
        ]}
      />
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="container mx-auto py-10 space-y-4 max-w-lg"
      >
        <Label htmlFor="name">الاسم</Label>
        <Input {...register("name")} placeholder="الاسم" required />
        {errors.name && <p className="text-red-500">الاسم مطلوب</p>}
        <Label htmlFor="age">العمر</Label>
        <Input {...register("age")} placeholder="العمر" required />
        {errors.age && <p className="text-red-500">العمر مطلوب</p>}
        <Label htmlFor="gender">الجنس</Label>
        <Input {...register("gender")} placeholder="الجنس" required />
        {errors.gender && <p className="text-red-500">الجنس مطلوب</p>}
        <Label htmlFor="phone">رقم الجوال</Label>
        <Input {...register("phone")} placeholder="رقم الجوال" required />
        {errors.phone && <p className="text-red-500">رقم الجوال مطلوب</p>}
        <Label htmlFor="programId">رقم البرنامج</Label>
        <Input readOnly value={id} className="bg-gray-200" />
        <Button type="submit" className="w-full">
          ارسال
        </Button>
      </form>
    </>
  );
}
