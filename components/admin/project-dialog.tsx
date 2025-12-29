"use client";

import type React from "react";

import { useState, useEffect } from "react";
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
import { createProject, updateProject } from "@/lib/admin-api";
import { Switch } from "@/components/ui/switch";
import { X, Upload } from "lucide-react";
import { Project } from "@/types/projects-admin";
import toast from "react-hot-toast";

interface ProjectDialogProps {
  open: boolean;
  onClose: (refresh?: boolean) => void;
  project?: Project;
}

export function ProjectDialog({ open, onClose, project }: ProjectDialogProps) {
  const [formData, setFormData] = useState({
    title_ar: "",
    description_ar: "",
    order: 0,
    is_active: true,
  });
  const [files, setFiles] = useState<File[]>([]);
  const [existingImages, setExistingImages] = useState<
    Array<{ id: number; image: string }>
  >([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (project) {
      setFormData({
        title_ar: project.title?.ar || "",
        description_ar: project.description?.ar || "",
        order: project.order || 0,
        is_active: project.is_active ?? true,
      });
      setExistingImages(project.images || []);
    } else {
      setFormData({
        title_ar: "",
        description_ar: "",
        order: 0,
        is_active: true,
      });
      setFiles([]);
      setExistingImages([]);
    }
  }, [project, open]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
    }
  };

  const removeExistingImage = (id: number) => {
    setExistingImages(existingImages.filter((img) => img.id !== id));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = new FormData();
      data.append("title_ar", formData.title_ar);
      data.append("description_ar", formData.description_ar);
      data.append("order", formData.order.toString());
      data.append("is_active", formData.is_active ? "1" : "0");

      if (project) {
        data.append("_method", "PUT");
      }

      // Send new images
      files.forEach((file, index) => {
        data.append(`images[${index}]`, file);
      });

      // Send existing image IDs to keep (when editing)
      if (project && existingImages.length > 0) {
        existingImages.forEach((img, index) => {
          data.append(`existing_images[${index}]`, img.id.toString());
        });
      }

      let response;
      if (project) {
        response = await updateProject(project.id, data);
      } else {
        response = await createProject(data);
      }

      if (response.errors) {
        const firstError = Object.values(response.errors)[0] as string[];
        toast.error(firstError[0] || "يرجى التأكد من البيانات المدخلة");
        return;
      }

      toast.success(
        project ? "تم تحديث المشروع بنجاح" : "تم اضافة المشروع بنجاح"
      );
      onClose(true);
    } catch (error) {
      console.log("Save error:", error);
      toast.error("حدث خطأ غير متوقع");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={() => onClose()}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{project ? "تعديل المشروع" : "اضافة مشروع"}</DialogTitle>
          <DialogDescription>
            {project ? "تعديل تفاصيل المشروع" : "اضافة مشروع جديد"}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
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
              placeholder="مخيم بَصمتي القيادي"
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
              rows={3}
              dir="rtl"
              placeholder="مشروع ريادي لتطوير مهارات الشباب..."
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

          <div className="space-y-4">
            {existingImages.length > 0 && (
              <div className="space-y-2">
                <Label>الصور الحالية ({existingImages.length})</Label>
                <div className="grid grid-cols-4 gap-4">
                  {existingImages.map((img) => (
                    <div
                      key={img.id}
                      className="relative aspect-square rounded-md overflow-hidden border border-border group"
                    >
                      <img
                        src={typeof img === "string" ? img : img.image}
                        alt="Project"
                        className="w-full h-full object-cover"
                      />
                      <Button
                        type="button"
                        variant="destructive"
                        size="icon"
                        className="absolute -top-1 -right-1 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={() => removeExistingImage(img.id)}
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="images">إضافة صور جديدة</Label>
              <div className="flex items-center gap-2">
                <Input
                  id="images"
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleFileChange}
                  className="flex-1"
                />
                <Upload className="w-5 h-5 text-muted-foreground" />
              </div>
            </div>
          </div>
          {files.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-2">
              {files.map((file, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 px-3 py-1.5 bg-muted rounded-md text-sm"
                >
                  <span className="truncate max-w-[200px]">{file.name}</span>
                  <button
                    type="button"
                    onClick={() =>
                      setFiles(files.filter((_, i) => i !== index))
                    }
                    className="text-muted-foreground hover:text-destructive"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="flex items-center gap-2">
            <Switch
              id="is_active"
              checked={formData.is_active}
              onCheckedChange={(checked) =>
                setFormData({ ...formData, is_active: checked })
              }
              style={{ direction: "ltr" }}
            />
            <Label htmlFor="is_active">نشط</Label>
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
              {loading ? "جار الحفظ..." : project ? "تحديث" : "اضافة"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
