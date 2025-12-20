"use client";

import { useState } from "react";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { type JoinForm } from "@/types/join-form";

export default function Form() {
  const [formData, setFormData] = useState<JoinForm>({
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
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, checked } = e.target;

    setFormData((prev) => {
      let updated = [...prev.training_fields];

      if (checked) {
        updated.push(id);
      } else {
        updated = updated.filter((item) => item !== id);
      }

      return { ...prev, training_fields: updated };
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(formData);
  };
  return (
    <form>
      <Card className="rounded-3xl">
        <CardContent className="p-8">
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">المعلومات الشخصية</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">
                  الاسم الكامل
                </label>
                <input
                  type="text"
                  name="full_name"
                  value={formData.full_name}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                  placeholder="أدخل اسمك الكامل"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">العمر</label>
                <input
                  type="number"
                  className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                  placeholder="أدخل عمرك"
                  value={formData.age}
                  name="age"
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">
                  رقم الجوال مع مقدمة البلد
                </label>
                <input
                  type="tel"
                  className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                  placeholder="+972 50 123 4567"
                  value={formData.phone}
                  name="phone"
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  البريد الإلكتروني
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                  placeholder="email@example.com"
                  value={formData.email}
                  name="email"
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">
                مكان الاقامة
              </label>
              <input
                type="text"
                className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                placeholder="اين تقيم حالياً"
                value={formData.residence}
                name="residence"
                onChange={handleInputChange}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">الجنس</label>
              <select
                className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                required
                value={formData.gender}
                name="gender"
                onChange={handleInputChange}
              >
                <option value={"male"}>ذكر</option>
                <option value={"female"}>انثى</option>
              </select>
            </div>

            <div className="space-y-6 pt-5">
              <h2 className="text-2xl font-bold">الخبرة والمهارات</h2>
              <div>
                <label className="block text-sm font-medium mb-2">
                  المؤهل العلمي
                </label>
                <select
                  className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                  value={formData.qualification}
                  name="qualification"
                  required
                >
                  <option>ثانوية عامة</option>
                  <option>بكالوريوس</option>
                  <option>ماجستير</option>
                  <option>غير ذلك</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  في حال اخترت (غير ذلك)
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                  value={formData.qualification_other}
                  name="qualification_other"
                  onChange={handleInputChange}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  التخصص العام
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                  placeholder="أدخل تخصصك"
                  required
                  value={formData.specialization}
                  name="specialization"
                  onChange={handleInputChange}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  سنوات الخبرة كمدرب؟
                </label>
                <input
                  type="number"
                  className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                  placeholder="عدد السنوات"
                  required
                  value={formData.experience_years}
                  name="experience_years"
                  onChange={handleInputChange}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  إسم البرنامج / الدورة التي ترغب تقديمها مع همم
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                  placeholder="اسم البرنامج / الدورة"
                  required
                  value={formData.program_name}
                  name="program_name"
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                هل تمتلك صفحات على مواقع التواصل الاجتماعي
              </label>
              <textarea
                rows={5}
                className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                placeholder="أخبرنا عنها..."
                value={formData.social_links}
                name="social_links"
                onChange={(e) =>
                  setFormData((p) => ({
                    ...p,
                    [e.target.name]: e.target.value,
                  }))
                }
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">
                هل قدمت دورات تدريبية مسبقًا
              </label>
              <div>
                <input
                  type="radio"
                  id="yes"
                  name="has_previous_courses"
                  value="true"
                  onChange={() =>
                    setFormData((p) => ({ ...p, has_previous_courses: true }))
                  }
                />
                <label htmlFor="yes" className="pl-5">
                  نعم
                </label>

                <input
                  type="radio"
                  id="no"
                  name="has_previous_courses"
                  value="false"
                  onChange={() =>
                    setFormData((p) => ({ ...p, has_previous_courses: false }))
                  }
                />
                <label htmlFor="no">لا</label>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                إذا كان الجواب نعم - أين وما هي؟
              </label>
              <input
                type="text"
                className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                placeholder="الدورات التدريبية التي قدمتها"
                value={formData.courses_description}
                name="courses_description"
                onChange={handleInputChange}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">
                ما مخرجات الدورة أو البرنامج التدريبي الذي ستقدمه
              </label>
              <textarea
                rows={5}
                className="..."
                placeholder="..."
                value={formData.course_outcomes}
                name="course_outcomes"
                onChange={(e) =>
                  setFormData((p) => ({
                    ...p,
                    [e.target.name]: e.target.value,
                  }))
                }
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">
                نبذة مختصرة عنك
              </label>
              <textarea
                rows={5}
                className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                placeholder="نبذة مختصرة"
                required
                value={formData.about_me}
                name="about_me"
                onChange={(e) =>
                  setFormData((p) => ({
                    ...p,
                    [e.target.name]: e.target.value,
                  }))
                }
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">
                المجال الذي ستدرب فيه
              </label>
              <div className="flex justify-between gap-4">
                <div className="[&_div]:flex [&_div]:gap-2 shrink-0">
                  <div>
                    <input
                      type="checkbox"
                      id="leadership"
                      checked={formData.training_fields.includes("leadership")}
                      onChange={handleCheckboxChange}
                    />
                    <label htmlFor="leadership">قيادة</label>
                  </div>
                  <div>
                    <input
                      type="checkbox"
                      id="tarb"
                      checked={formData.training_fields.includes("tarb")}
                      onChange={handleCheckboxChange}
                    />
                    <label htmlFor="tarb">تربية</label>
                  </div>
                  <div>
                    <input
                      type="checkbox"
                      id="odt"
                      checked={formData.training_fields.includes("odt")}
                      onChange={handleCheckboxChange}
                    />
                    <label htmlFor="odt">فعاليات odt</label>
                  </div>
                  <div>
                    <input
                      type="checkbox"
                      id="rlgn"
                      checked={formData.training_fields.includes("rlgn")}
                      onChange={handleCheckboxChange}
                    />
                    <label htmlFor="rlgn">علوم شرعية</label>
                  </div>
                </div>
                <div className="[&_div]:flex [&_div]:gap-2">
                  <div>
                    <input
                      type="checkbox"
                      id="mangement"
                      checked={formData.training_fields.includes("mangement")}
                      onChange={handleCheckboxChange}
                    />
                    <label htmlFor="mangement">ادارة</label>
                  </div>
                  <div>
                    <input
                      type="checkbox"
                      id="thinking"
                      checked={formData.training_fields.includes("thinking")}
                      onChange={handleCheckboxChange}
                    />
                    <label htmlFor="thinking">
                      توجيه مجموعات تفكير إبداعي وتحفيزي
                    </label>
                  </div>
                  <div>
                    <input
                      type="checkbox"
                      id="support"
                      checked={formData.training_fields.includes("support")}
                      onChange={handleCheckboxChange}
                    />
                    <label htmlFor="support">دعم نفسي</label>
                  </div>
                  <div>
                    <input
                      type="checkbox"
                      id="else"
                      checked={formData.training_fields.includes("else")}
                      onChange={handleCheckboxChange}
                    />
                    <label htmlFor="else">غير ذلك</label>
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  في حال اخترت (غير ذلك) - ما المجالات الإضافية التي ترغب
                  بالتدريب فيها
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                  placeholder="المجالات"
                  value={formData.training_field_other}
                  required
                  name="training_field_other"
                  onChange={handleInputChange}
                />
              </div>
            </div>
          </div>
          <div className="flex gap-4 mt-8">
            <Button
              size="lg"
              className="flex-1 rounded-full bg-linear-to-r from-secondary to-primary text-white font-bold"
              type="submit"
            >
              إرسال الطلب
            </Button>
          </div>
        </CardContent>
      </Card>
    </form>
  );
}
