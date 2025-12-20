"use client";

import type React from "react";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { createAnnualProgram, updateAnnualProgram } from "@/lib/admin-api";
import { Switch } from "@/components/ui/switch";
import { AnnualProgramAdmin } from "@/types/annual-admin";
import { Upload, X } from "lucide-react";
import Image from "next/image";

interface AnnualProgramDialogProps {
  open: boolean;
  onClose: (refresh?: boolean) => void;
  program?: AnnualProgramAdmin;
}

export function AnnualProgramDialog({
  open,
  onClose,
  program,
}: AnnualProgramDialogProps) {
  const [formData, setFormData] = useState({
    title_ar: "",
    description_ar: "",
    is_open: true,
    application_deadline: "",
    duration: "",
    capacity: "",
    order: 0,
  });
  const [loading, setLoading] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (program) {
      setFormData({
        title_ar: program.title || "",
        description_ar: program.description || "",
        is_open: program.isOpen ?? true,
        application_deadline: program.applicationDeadline
          ? program.applicationDeadline.split("T")[0].split(" ")[0]
          : "",
        duration: program.duration || "",
        capacity: program.capacity || "",
        order: 0, // Not in current type, but needed for API
      });
      setImagePreview(program.image || "");
    } else {
      setFormData({
        title_ar: "",
        description_ar: "",
        is_open: true,
        application_deadline: "",
        duration: "",
        capacity: "",
        order: 0,
      });
      setImagePreview("");
    }
    setImageFile(null);
  }, [program, open]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const url = URL.createObjectURL(file);
      setImagePreview(url);
    }
  };

  const removeImage = () => {
    setImageFile(null);
    setImagePreview("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = new FormData();
      data.append("title_ar", formData.title_ar);
      data.append("description_ar", formData.description_ar);
      data.append("is_open", formData.is_open ? "1" : "0");
      data.append("application_deadline", formData.application_deadline);
      data.append("duration", formData.duration);
      data.append("capacity", formData.capacity);
      data.append("order", formData.order.toString());

      if (imageFile) {
        data.append("image", imageFile);
      }

      if (program) {
        data.append("_method", "PUT");
        await updateAnnualProgram(program.id, data);
      } else {
        await createAnnualProgram(data);
      }
      onClose(true);
    } catch (error) {
      console.log("Save error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={() => onClose()}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {program ? "تعديل البرنامج" : "اضافة برنامج جديد"}
          </DialogTitle>
          <DialogDescription>
            {program ? "عدل تفاصيل البرنامج" : "عمل برنامج سنوي جديد"}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label>صورة البرنامج</Label>
            <div className="flex flex-col items-center gap-4 p-4 border-2 border-dashed rounded-lg">
              {imagePreview ? (
                <div className="relative w-full max-w-sm aspect-video">
                  <Image
                    src={imagePreview}
                    alt="Preview"
                    fill
                    className="object-cover rounded-md"
                  />
                  <Button
                    type="button"
                    variant="destructive"
                    size="icon"
                    className="absolute top-2 right-2 h-6 w-6"
                    onClick={removeImage}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ) : (
                <div
                  className="flex flex-col items-center justify-center w-full h-32 cursor-pointer bg-muted/50 hover:bg-muted/70 rounded-md transition-colors"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload className="h-8 w-8 text-muted-foreground mb-2" />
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

          <div className="space-y-2">
            <Label htmlFor="title_ar">العنوان</Label>
            <Input
              id="title_ar"
              value={formData.title_ar}
              onChange={(e) =>
                setFormData({ ...formData, title_ar: e.target.value })
              }
              required
              dir="rtl"
              placeholder="برنامج القيادة الصيفي"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description_ar">الوصف</Label>
            <Textarea
              id="description_ar"
              value={formData.description_ar}
              onChange={(e) =>
                setFormData({ ...formData, description_ar: e.target.value })
              }
              rows={4}
              dir="rtl"
              placeholder="برنامج قيادي مكثّف..."
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="application_deadline">آخر موعد للتقديم</Label>
              <Input
                id="application_deadline"
                type="date"
                value={formData.application_deadline}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    application_deadline: e.target.value,
                  })
                }
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="order">ترتيب العرض</Label>
              <Input
                id="order"
                type="number"
                value={formData.order}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    order: Number.parseInt(e.target.value) || 0,
                  })
                }
                min="0"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="duration">المدة</Label>
              <Input
                id="duration"
                value={formData.duration}
                onChange={(e) =>
                  setFormData({ ...formData, duration: e.target.value })
                }
                placeholder="مثال: 6 أشهر"
                dir="rtl"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="capacity">العدد المتاح</Label>
              <Input
                id="capacity"
                value={formData.capacity}
                onChange={(e) =>
                  setFormData({ ...formData, capacity: e.target.value })
                }
                placeholder="مثال: 20"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Switch
              id="is_open"
              checked={formData.is_open}
              onCheckedChange={(checked) =>
                setFormData({ ...formData, is_open: checked })
              }
            />
            <Label htmlFor="is_open">نشط (متاح للتسجيل)</Label>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onClose()}
              disabled={loading}
            >
              الغاء
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "جار الحفظ..." : program ? "تحديث" : "اضافة"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
