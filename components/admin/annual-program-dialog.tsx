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
  const [formData, setFormData] = useState<AnnualProgramAdmin>({
    id: 0,
    title: "",
    description: "",
    isOpen: true,
    image: "",
    applicationDeadline: "",
    duration: "",
    capacity: "",
    history: [],
  });
  const [loading, setLoading] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (program) {
      setFormData({
        id: program.id,
        title: program.title || "",
        description: program.description || "",
        isOpen: program.isOpen ?? true,
        image: program.image || "",
        applicationDeadline: program.applicationDeadline
          ? program.applicationDeadline.split("T")[0].split(" ")[0]
          : "",
        duration: program.duration || "",
        capacity: program.capacity || "",
        history: program.history || [],
      });
      setImagePreview(program.image || "");
    } else {
      setFormData({
        id: 0,
        title: "",
        description: "",
        isOpen: true,
        image: "",
        applicationDeadline: "",
        duration: "",
        capacity: "",
        history: [],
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
      data.append("title", formData.title);
      data.append("description", formData.description);
      data.append("isOpen", formData.isOpen ? "1" : "0");
      data.append("applicationDeadline", formData.applicationDeadline);
      data.append("duration", formData.duration);
      data.append("capacity", formData.capacity);

      if (imageFile) {
        data.append("image", imageFile);
      }

      if (program) {
        data.append("_method", "PUT"); // Use if backend requires it for multipart/form-data updates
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

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="title">العنوان</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="applicationDeadline">آخر موعد للتقديم</Label>
              <Input
                id="applicationDeadline"
                type="date"
                value={formData.applicationDeadline}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    applicationDeadline: e.target.value,
                  })
                }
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

          <div className="space-y-2">
            <Label htmlFor="description">الوصف</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              rows={4}
            />
          </div>

          <div className="flex items-center gap-2">
            <Switch
              id="isOpen"
              checked={formData.isOpen}
              onCheckedChange={(checked) =>
                setFormData({ ...formData, isOpen: checked })
              }
            />
            <Label htmlFor="isOpen">نشط (متاح للتسجيل)</Label>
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
