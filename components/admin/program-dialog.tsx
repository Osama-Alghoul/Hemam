"use client";

import React, { useEffect, useRef, useState } from "react";
import { Upload, X, Plus, Trash2 } from "lucide-react";
import { useForm, useFieldArray } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { createProgram, updateProgram } from "@/lib/admin-api";
import { ProgramAdmin } from "@/types/programs-admin";
import toast from "react-hot-toast";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const programSchema = z.object({
  title_ar: z.string().min(1, "العنوان مطلوب"),
  description_ar: z.string().optional(),
  is_open: z.boolean(),
  application_deadline: z.string().optional(),
  duration: z.string().optional(),
  capacity: z.string().optional(),
  order: z.number().min(0),
  season: z.string().optional(),
  history: z
    .array(
      z.object({
        id: z.number().optional(),
        year: z.string().optional(),
        achievements: z.string().array().optional(),
        imageFiles: z.array(z.any()).optional(), // ملفات الصور الجديدة
        existingImages: z
          .array(
            z.object({
              id: z.number(),
              image: z.string(),
            }),
          )
          .optional(), // الصور الموجودة مسبقاً
      }),
    )
    .optional(),
  form_url: z.string().optional(),
});

type ProgramFormValues = z.infer<typeof programSchema>;

interface ProgramDialogProps {
  open: boolean;
  onClose: (refresh?: boolean) => void;
  program?: ProgramAdmin | null;
}

export function ProgramDialog({ open, onClose, program }: ProgramDialogProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    control,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<ProgramFormValues>({
    resolver: zodResolver(programSchema),
    defaultValues: {
      title_ar: "",
      description_ar: "",
      is_open: true,
      application_deadline: "",
      duration: "",
      capacity: "",
      order: 0,
      season: "",
      history: [],
      form_url: "",
    },
  });

  const {
    fields: historyFields,
    append,
    remove,
    update,
  } = useFieldArray({
    control,
    name: "history",
  });

  useEffect(() => {
    if (program) {
      console.log("Editing program:", program);
      reset({
        title_ar: program.title?.ar || "",
        description_ar: program.description?.ar || "",
        is_open: program.isOpen ?? true,
        application_deadline: program.applicationDeadline
          ? program.applicationDeadline.split("T")[0]
          : "",
        duration: program.duration || "",
        capacity: program.capacity || "",
        order: program.order || 0,
        season: program.season || "",
        history:
          program.history?.map((h) => ({
            id: h.id,
            year: h.year ? String(h.year) : "",
            achievements: h.achievements || [],
            imageFiles: [],
            existingImages: h.images || [],
          })) || [],
        form_url: program.formUrl || program.form_url || "",
      });
      setImagePreview(program.image || "");
    } else {
      reset({
        title_ar: "",
        description_ar: "",
        is_open: true,
        application_deadline: "",
        duration: "",
        capacity: "",
        order: 0,
        season: "",
        history: [],
        form_url: "",
      });
      setImagePreview("");
    }
    setImageFile(null);
  }, [program, open, reset]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const removeImage = () => {
    setImageFile(null);
    setImagePreview("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleHistoryImagesChange = (index: number, files: FileList) => {
    const currentValues = getValues(`history.${index}`);
    const currentFiles = currentValues.imageFiles || [];
    update(index, {
      ...currentValues,
      imageFiles: [...currentFiles, ...Array.from(files)],
    });
  };

  const removeHistoryFile = (index: number, fileIndex: number) => {
    const currentValues = getValues(`history.${index}`);
    const currentFiles = currentValues.imageFiles || [];
    const newFiles = [...currentFiles];
    newFiles.splice(fileIndex, 1);
    update(index, { ...currentValues, imageFiles: newFiles });
  };

  const removeHistoryExistingImage = (index: number, imgIndex: number) => {
    const currentValues = getValues(`history.${index}`);
    const existingImages = currentValues.existingImages || [];
    const newExisting = [...existingImages];
    newExisting.splice(imgIndex, 1);
    update(index, { ...currentValues, existingImages: newExisting });
  };

  const addAchievement = (index: number) => {
    const currentValues = getValues(`history.${index}`);
    const achievements = currentValues.achievements || [];
    update(index, {
      ...currentValues,
      achievements: [...achievements, ""],
    });
  };

  const removeAchievement = (index: number, achIndex: number) => {
    const currentValues = getValues(`history.${index}`);
    const achievements = currentValues.achievements || [];
    achievements.splice(achIndex, 1);
    update(index, { ...currentValues, achievements });
  };

  const onSubmit = async (values: ProgramFormValues) => {
    const data = new FormData();
    data.append("title_ar", values.title_ar);
    data.append("description_ar", values.description_ar || "");
    data.append("is_open", values.is_open ? "1" : "0");
    data.append("application_deadline", values.application_deadline || "");
    data.append("duration", values.duration || "");
    data.append("capacity", values.capacity || "");
    data.append("order", values.order.toString());
    data.append("season", values.season || "");
    data.append("form_url", values.form_url || "");

    if (imageFile) data.append("image", imageFile);

    // ارسال الـ history
    if (values.history) {
      values.history.forEach((h, i) => {
        if (h.id) {
          data.append(`history[${i}][id]`, h.id.toString());
        }
        data.append(`history[${i}][year]`, h.year || "");
        h.achievements?.forEach((a, j) => {
          data.append(`history[${i}][achievements][${j}]`, a);
        });
        if (h.imageFiles && h.imageFiles.length > 0) {
          h.imageFiles.forEach((file: File, j: number) => {
            data.append(`history[${i}][images][${j}]`, file);
          });
        }
        if (h.existingImages && h.existingImages.length > 0) {
          h.existingImages.forEach((img: any, j: number) => {
            data.append(
              `history[${i}][existing_images][${j}]`,
              img.id.toString(),
            );
          });
        }
      });
    }

    try {
      let response;
      if (program) {
        data.append("_method", "PUT");
        response = await updateProgram(program.id, data);
      } else {
        response = await createProgram(data);
      }

      if (response.errors) {
        const firstError = Object.values(response.errors)[0] as string[];
        toast.error(firstError[0] || "يرجى التأكد من البيانات المدخلة");
        return;
      }

      toast.success(
        program ? "تم تحديث البرنامج بنجاح" : "تم اضافة البرنامج بنجاح",
      );
      onClose(true);
    } catch (error) {
      console.log("Submit error:", error);
      toast.error("حدث خطأ غير متوقع");
    }
  };

  const isOpen = watch("is_open");

  return (
    <Dialog open={open} onOpenChange={() => onClose()}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {program ? "تعديل البرنامج" : "إضافة برنامج جديد"}
          </DialogTitle>
          <DialogDescription>
            {program ? "عدل تفاصيل البرنامج" : "إنشاء برنامج سنوي جديد"}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Image */}
          <div className="space-y-2">
            <Label>صورة البرنامج</Label>
            <div className="flex flex-col items-center gap-4 p-4 border-2 border-dashed rounded-lg aspect-4/3 overflow-hidden">
              {imagePreview ? (
                <div className="relative w-full max-w-sm">
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="object-contain rounded-md"
                  />
                  <Button
                    type="button"
                    size="icon"
                    variant="destructive"
                    className="absolute top-2 right-2 h-6 w-6"
                    onClick={removeImage}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ) : (
                <div
                  className="flex flex-col items-center justify-center w-full h-full cursor-pointer bg-muted/50 hover:bg-muted/70 rounded-md"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload className="h-8 w-8 mb-2 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">
                    اضغط لرفع صورة
                  </span>
                </div>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImageChange}
              />
            </div>
          </div>

          {/* Title */}
          <div className="space-y-2">
            <Label>العنوان</Label>
            <Input {...register("title_ar")} dir="rtl" />
            {errors.title_ar && (
              <p className="text-sm text-red-500">{errors.title_ar.message}</p>
            )}
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label>الوصف</Label>
            <Textarea {...register("description_ar")} rows={3} dir="rtl" />
          </div>

          {/* Form URL */}
          <div className="space-y-2">
            <Label>رابط النموذج</Label>
            <Input
              {...register("form_url")}
              dir="ltr"
              placeholder="https://docs.google.com/forms/example"
            />
            {errors.form_url && (
              <p className="text-sm text-red-500">{errors.form_url.message}</p>
            )}
          </div>

          {/* Dates & Order */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>آخر موعد للتقديم</Label>
              <Input type="date" {...register("application_deadline")} />
            </div>
            <div className="space-y-2">
              <Label>الموسم</Label>
              <Select
                value={watch("season")}
                onValueChange={(value) => setValue("season", value)}
              >
                <SelectTrigger dir="rtl">
                  <SelectValue placeholder="اختر الموسم" />
                </SelectTrigger>
                <SelectContent dir="rtl">
                  <SelectItem value="summer">صيف</SelectItem>
                  <SelectItem value="winter">شتاء</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Duration + Capacity */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>المدة</Label>
              <Input {...register("duration")} />
            </div>
            <div className="space-y-2">
              <Label>العدد المتاح</Label>
              <Input {...register("capacity")} />
            </div>
          </div>

          {/* Order & Active Switch */}
          <div className="flex items-center justify-between gap-4 p-4 border rounded-lg bg-muted/30">
            <div className="flex items-center gap-2">
              <Switch
                checked={isOpen}
                onCheckedChange={(checked) => setValue("is_open", checked)}
                style={{ direction: "ltr" }}
              />
              <Label>نشط (متاح للتسجيل)</Label>
            </div>
            <div className="flex items-center gap-2">
              <Label className="whitespace-nowrap">الترتيب</Label>
              <Input
                type="number"
                {...register("order", { valueAsNumber: true })}
                className="w-20"
              />
            </div>
          </div>

          {/* History */}
          <div className="space-y-4">
            <Label>التاريخ والإنجازات</Label>

            {(watch("history") || []).map((field, index) => (
              <div
                key={historyFields[index]?.id || index}
                className="p-4 border rounded-lg space-y-2 relative"
              >
                {/* زر حذف السنة */}
                <Button
                  type="button"
                  size="icon"
                  variant="destructive"
                  className="absolute top-2 left-2"
                  onClick={() => remove(index)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>

                {/* السنة */}
                <Input
                  placeholder="السنة"
                  {...register(`history.${index}.year`)}
                />

                {/* صور التاريخ بالتصميم الجديد (متعددة) */}
                <div className="space-y-4">
                  <Label className="text-sm">صور السنة</Label>

                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
                    {/* عرض الصور الموجودة */}
                    {field.existingImages?.map((img, imgIndex) => (
                      <div
                        key={`existing-${imgIndex}`}
                        className="relative aspect-square"
                      >
                        <img
                          src={img.image}
                          alt="History"
                          className="w-full h-full object-cover rounded-md border"
                        />
                        <Button
                          type="button"
                          variant="destructive"
                          size="icon"
                          className="absolute -top-1.5 -right-1.5 h-6 w-6 rounded-full"
                          onClick={() =>
                            removeHistoryExistingImage(index, imgIndex)
                          }
                        >
                          <X className="h-3 w-3" />
                        </Button>
                      </div>
                    ))}

                    {/* عرض الصور الجديدة */}
                    {field.imageFiles?.map((file: File, fileIndex: number) => (
                      <div
                        key={`new-${fileIndex}`}
                        className="relative aspect-square"
                      >
                        <img
                          src={URL.createObjectURL(file)}
                          alt="New History"
                          className="w-full h-full object-cover rounded-md border"
                        />
                        <Button
                          type="button"
                          variant="destructive"
                          size="icon"
                          className="absolute -top-1.5 -right-1.5 h-6 w-6 rounded-full"
                          onClick={() => removeHistoryFile(index, fileIndex)}
                        >
                          <X className="h-3 w-3" />
                        </Button>
                      </div>
                    ))}

                    {/* زر إضافة صور */}
                    <div
                      className="aspect-square flex flex-col items-center justify-center border-2 border-dashed rounded-md cursor-pointer hover:bg-muted/50 text-muted-foreground"
                      onClick={() =>
                        document
                          .getElementById(`history-images-${index}`)
                          ?.click()
                      }
                    >
                      <Plus className="h-6 w-6" />
                      <span className="text-[10px] mt-1">إضافة صور</span>
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={(e) => {
                          if (e.target.files)
                            handleHistoryImagesChange(index, e.target.files);
                        }}
                        className="hidden"
                        id={`history-images-${index}`}
                      />
                    </div>
                  </div>
                </div>

                {/* الإنجازات */}
                <div className="space-y-1">
                  {(field.achievements || []).map((ach, achIndex) => (
                    <div key={achIndex} className="flex gap-2">
                      <Input
                        placeholder="إنجاز"
                        {...register(
                          `history.${index}.achievements.${achIndex}`,
                        )}
                      />
                      <Button
                        type="button"
                        size="icon"
                        variant="destructive"
                        onClick={() => removeAchievement(index, achIndex)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                  <Button
                    type="button"
                    size="sm"
                    onClick={() => addAchievement(index)}
                  >
                    <Plus className="h-4 w-4 mr-1" /> إضافة إنجاز
                  </Button>
                </div>
              </div>
            ))}

            {/* زر إضافة سنة جديدة */}
            <Button
              type="button"
              size="sm"
              onClick={() =>
                append({
                  year: "",
                  achievements: [],
                  imageFiles: [],
                  existingImages: [],
                })
              }
            >
              <Plus className="h-4 w-4 mr-1" /> إضافة سنة جديدة
            </Button>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onClose()}
              disabled={isSubmitting}
            >
              إلغاء
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "جار الحفظ..." : program ? "تحديث" : "إضافة"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
