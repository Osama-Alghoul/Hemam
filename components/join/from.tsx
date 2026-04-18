"use client";

import { JoinForm } from "@/types/join-form";
import { useState } from "react";
import toast from "react-hot-toast";

export default function TrainerForm() {
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState<JoinForm>({
    full_name: "",
    age: 0,
    phone: "",
    email: "",
    residence: "",
    gender: "male",
    qualification: "",
    qualification_other: "",
    specialization: "",
    experience_years: 0,
    program_name: "",
    social_links: {
      facebook: "",
      instagram: "",
    },
    has_previous_courses: false,
    courses_description: "",
    course_outcomes: "",
    about_me: "",
    training_fields: [],
    training_field_other: "",
  });

  const update = (key: string, value: any) =>
    setForm((p) => ({ ...p, [key]: value }));

  const updateSocial = (key: "facebook" | "instagram", value: string) =>
    setForm((p) => ({
      ...p,
      social_links: { ...p.social_links, [key]: value },
    }));

  const toggleField = (value: string) => {
    setForm((p) => ({
      ...p,
      training_fields: p.training_fields.includes(value)
        ? p.training_fields.filter((v) => v !== value)
        : [...p.training_fields, value],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const payload = {
      ...form,
      age: Number(form.age),
      experience_years: Number(form.experience_years),
      has_previous_courses: form.has_previous_courses ? true : false,
      social_links: form.social_links, // Send as object, backend expects array/object
      phone: form.phone.replace(/\s/g, ""), // User must include + or we force it? Regex says ^\+\d...
      training_fields: form.training_fields,
    };

    try {
      const res = await fetch("/api/guest/join", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const errorData = await res.json();
        toast.error(errorData.message || "حدث خطأ أثناء التسجيل");
        if (res.status === 422) {
          const firstError = Object.values(
            errorData.errors || {},
          )[0] as string[];
          throw new Error(
            firstError?.[0] || errorData.message || "بيانات غير صالحة",
          );
        }
        throw new Error(errorData.message || "حدث خطأ أثناء التسجيل");
      }
      toast.success("تم التسجيل بنجاح");
    } catch (error: any) {
      toast.error(error.message || "حدث خطأ أثناء التسجيل");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="rounded-3xl border border-border shadow-lg bg-background p-8 space-y-8">
        <h2 className="text-2xl font-bold">المعلومات الشخصية</h2>

        {/* الاسم + العمر */}
        <div className="grid md:grid-cols-2 gap-6">
          <Field label="الاسم الكامل">
            <input
              className={inputClass}
              value={form.full_name}
              onChange={(e) => update("full_name", e.target.value)}
              required
            />
          </Field>

          <Field label="العمر">
            <input
              type="number"
              className={inputClass}
              value={form.age}
              onChange={(e) => update("age", e.target.value)}
              required
            />
          </Field>
        </div>

        {/* الهاتف + الإيميل */}
        <div className="grid md:grid-cols-2 gap-6">
          <Field label="رقم الجوال مع مقدمة الدولة">
            <input
              className={inputClass}
              value={form.phone}
              onChange={(e) => update("phone", e.target.value)}
              required
            />
          </Field>

          <Field label="البريد الإلكتروني">
            <input
              type="email"
              className={inputClass}
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
              required
            />
          </Field>
        </div>

        <Field label="مكان الإقامة">
          <input
            className={inputClass}
            value={form.residence}
            onChange={(e) => update("residence", e.target.value)}
            required
          />
        </Field>

        <Field label="الجنس">
          <select
            className={inputClass}
            value={form.gender}
            onChange={(e) => update("gender", e.target.value)}
          >
            <option value="male">ذكر</option>
            <option value="female">أنثى</option>
          </select>
        </Field>

        <h2 className="text-2xl font-bold pt-4">الخبرة والمهارات</h2>

        <Field label="المؤهل العلمي">
          <select
            className={inputClass}
            value={form.qualification}
            onChange={(e) => update("qualification", e.target.value)}
            required
          >
            <option value="">اختر</option>
            <option value="high_school">ثانوية</option>
            <option value="bachelor">بكالوريوس</option>
            <option value="master">ماجستير</option>
            <option value="other">غير ذلك</option>
          </select>
        </Field>

        <Field label="في حال اخترت غير ذلك">
          <input
            className={inputClass}
            value={form.qualification_other}
            onChange={(e) => update("qualification_other", e.target.value)}
          />
        </Field>

        <Field label="التخصص">
          <input
            className={inputClass}
            value={form.specialization}
            onChange={(e) => update("specialization", e.target.value)}
            required
          />
        </Field>

        <Field label="سنوات الخبرة كمدرب">
          <input
            type="number"
            className={inputClass}
            value={form.experience_years}
            onChange={(e) => update("experience_years", e.target.value)}
            required
          />
        </Field>

        <Field label="اسم البرنامج / الدورة التي ستقدمها">
          <input
            className={inputClass}
            value={form.program_name}
            onChange={(e) => update("program_name", e.target.value)}
            required
          />
        </Field>

        <div className="grid md:grid-cols-2 gap-6">
          <Field label="فيسبوك">
            <input
              className={inputClass}
              value={form.social_links.facebook}
              onChange={(e) => updateSocial("facebook", e.target.value)}
            />
          </Field>

          <Field label="إنستغرام">
            <input
              className={inputClass}
              value={form.social_links.instagram}
              onChange={(e) => updateSocial("instagram", e.target.value)}
            />
          </Field>
        </div>

        <Field label="هل قدمت دورات مسبقًا؟">
          <div className="flex gap-6">
            <Radio
              checked={form.has_previous_courses === true}
              onChange={() => update("has_previous_courses", true)}
              label="نعم"
            />
            <Radio
              checked={form.has_previous_courses === false}
              onChange={() => update("has_previous_courses", false)}
              label="لا"
            />
          </div>
        </Field>

        <Field label="في حال اخترت نعم ما هي الدورات التي قدمتها">
          <input
            className={inputClass}
            value={form.courses_description}
            onChange={(e) => update("courses_description", e.target.value)}
          />
        </Field>

        <Field label="ما خرجات الدورة التي ستقدمتها؟">
          <textarea
            rows={4}
            className={textareaClass}
            value={form.course_outcomes}
            onChange={(e) => update("course_outcomes", e.target.value)}
            required
          />
        </Field>

        <Field label="نبذة عنك">
          <textarea
            rows={4}
            className={textareaClass}
            value={form.about_me}
            onChange={(e) => update("about_me", e.target.value)}
            required
          />
        </Field>

        <Field label="مجالات التدريب">
          <div className="flex flex-wrap gap-4">
            {[
              ["leadership", "القيادة"],
              ["management", "الإدارة"],
              ["education", "التعليم"],
              ["guidance", "الإرشاد"],
              ["odt_activities", "أنشطة ODT"],
              ["psychological_support", "الدعم النفسي"],
              ["sharia_sciences", "علوم شرعية"],
              ["other", "غير ذلك"],
            ].map(([id, label]) => (
              <Checkbox
                key={id}
                checked={form.training_fields.includes(id)}
                onChange={() => toggleField(id)}
                label={label}
              />
            ))}
          </div>
        </Field>

        {form.training_fields.includes("other") && (
          <Field label="في حال اخترت غير ذلك">
            <input
              className={inputClass}
              value={form.training_field_other}
              onChange={(e) => update("training_field_other", e.target.value)}
            />
          </Field>
        )}

        <button
          disabled={loading}
          className="
            w-full
            py-3
            rounded-full
            bg-linear-to-r
            from-secondary
            to-primary
            text-white
            font-bold
            hover:opacity-90
            transition
          "
          aria-label={loading ? "جاري الإرسال..." : "إرسال الطلب"}
        >
          {loading ? "جاري الإرسال..." : "إرسال الطلب"}
        </button>
      </div>
    </form>
  );
}

/* ====== Helpers ====== */

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-muted-foreground">
        {label}
      </label>
      {children}
    </div>
  );
}

function Checkbox({ label, checked, onChange }: any) {
  return (
    <label className="flex items-center gap-2 cursor-pointer">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="w-4 h-4 accent-primary"
      />
      <span className="text-sm">{label}</span>
    </label>
  );
}

function Radio({ label, checked, onChange }: any) {
  return (
    <label className="flex items-center gap-2 cursor-pointer">
      <input
        type="radio"
        checked={checked}
        onChange={onChange}
        className="w-4 h-4 accent-primary"
      />
      <span className="text-sm">{label}</span>
    </label>
  );
}

const inputClass = `
  w-full
  px-4 py-3
  rounded-xl
  border border-input
  bg-background
  focus:outline-none
  focus:ring-2
  focus:ring-primary/30
  focus:border-primary
  transition
`;

const textareaClass = `
  w-full
  px-4 py-3
  rounded-xl
  border border-input
  bg-background
  resize-none
  focus:outline-none
  focus:ring-2
  focus:ring-primary/30
  focus:border-primary
  transition
`;
