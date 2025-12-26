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
import { createTrainer, updateTrainer } from "@/lib/admin-api";
import { Switch } from "@/components/ui/switch";
import { Upload, X } from "lucide-react";
import Image from "next/image";
import { useToast } from "@/components/ui/use-toast";

interface TrainerDialogProps {
  open: boolean;
  onClose: (refresh?: boolean) => void;
  trainer?: any;
}

export function TrainerDialog({ open, onClose, trainer }: TrainerDialogProps) {
  const [formData, setFormData] = useState({
    name_ar: "",
    bio_ar: "",
    order: 0,
    is_active: true,
  });
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (trainer) {
      setFormData({
        name_ar: trainer.name?.ar || trainer.name_ar || "",
        bio_ar: trainer.bio?.ar || trainer.bio_ar || "",
        order: trainer.order || 0,
        is_active: trainer.is_active ?? true,
      });
      setImagePreview(trainer.image || "");
    } else {
      setFormData({
        name_ar: "",
        bio_ar: "",
        order: 0,
        is_active: true,
      });
      setImagePreview("");
      setImage(null);
    }
  }, [trainer, open]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      const file = e.target.files[0];
      setImage(file);
      const url = URL.createObjectURL(file);
      setImagePreview(url);
    }
  };

  const removeImage = () => {
    setImage(null);
    setImagePreview("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = new FormData();
      data.append("name_ar", formData.name_ar);
      data.append("bio_ar", formData.bio_ar);
      data.append("order", formData.order.toString());
      data.append("is_active", formData.is_active ? "1" : "0");

      if (trainer) {
        data.append("_method", "PUT");
      }

      if (image) {
        data.append("image", image);
      }

      let response;
      if (trainer) {
        response = await updateTrainer(trainer.id, data);
      } else {
        response = await createTrainer(data);
      }

      if (response.errors) {
        const firstError = Object.values(response.errors)[0] as string[];
        toast({
          title: "خطأ في البيانات",
          description: firstError[0] || "يرجى التأكد من البيانات المدخلة",
          variant: "destructive",
        });
        return;
      }

      toast({
        title: "تم بنجاح",
        description: trainer
          ? "تم تحديث المدرب بنجاح"
          : "تم اضافة المدرب بنجاح",
      });
      onClose(true);
    } catch (error) {
      console.log("Save error:", error);
      toast({
        title: "خطأ",
        description: "حدث خطأ غير متوقع",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={() => onClose()}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {trainer ? "تعديل المدرب" : "اضافة مدرب جديد"}
          </DialogTitle>
          <DialogDescription>
            {trainer ? "تعديل بيانات المدرب" : "اضافة مدرب جديد للفريق"}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label>صورة المدرب</Label>
            <div className="flex flex-col items-center gap-4 p-4 border-2 border-dashed rounded-lg">
              {imagePreview ? (
                <div className="relative w-full max-w-sm aspect-square">
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="rounded-md"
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
                  onClick={() =>
                    document.getElementById("trainer-image")?.click()
                  }
                >
                  <Upload className="h-8 w-8 text-muted-foreground mb-2" />
                  <span className="text-sm text-muted-foreground">
                    اضغط لرفع صورة
                  </span>
                </div>
              )}
              <input
                id="trainer-image"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImageChange}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="name_ar">اسم المدرب</Label>
            <Input
              id="name_ar"
              value={formData.name_ar}
              onChange={(e) =>
                setFormData({ ...formData, name_ar: e.target.value })
              }
              dir="rtl"
              required
              placeholder="محمد أحمد"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="bio_ar">نبذة عن المدرب</Label>
            <Textarea
              id="bio_ar"
              value={formData.bio_ar}
              onChange={(e) =>
                setFormData({ ...formData, bio_ar: e.target.value })
              }
              rows={4}
              dir="rtl"
              placeholder="مدرب معتمد في القيادة والتطوير..."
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

          <div className="flex items-center gap-2">
            <Switch
              id="is_active"
              checked={formData.is_active}
              onCheckedChange={(checked) =>
                setFormData({ ...formData, is_active: checked })
              }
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
              {loading ? "جار الحفظ..." : trainer ? "تحديث" : "اضافة"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
