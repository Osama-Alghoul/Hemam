"use client";

import { useEffect, useState } from "react";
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
import {
  createKhawatirCategory,
  updateKhawatirCategory,
} from "@/lib/admin-api";
import { KhaterCategoryAdmin } from "@/types/khawatir";
import toast from "react-hot-toast";

interface CategoryDialogProps {
  open: boolean;
  onClose: (refresh?: boolean) => void;
  category: KhaterCategoryAdmin | null;
}

export function KhawatirCategoryDialog({
  open,
  onClose,
  category,
}: CategoryDialogProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    is_active: true,
  });

  useEffect(() => {
    if (category) {
      setFormData({
        name: category.name,
        description: category.description || "",
        is_active: category.is_active,
      });
    } else {
      setFormData({
        name: "",
        description: "",
        is_active: true,
      });
    }
  }, [category, open]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const payload = {
      name: formData.name,
      description: formData.description,
      is_active: formData.is_active,
    };

    try {
      if (category) {
        await updateKhawatirCategory(category.id, payload);
        toast.success("تم تحديث القسم بنجاح");
      } else {
        await createKhawatirCategory(payload);
        toast.success("تم إضافة القسم بنجاح");
      }
      onClose(true);
    } catch (error: any) {
      console.error(error);
      toast.error(error.message || "حدث خطأ ما");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={() => onClose()}>
      <DialogContent className="sm:max-w-[500px]" dir="rtl">
        <DialogHeader>
          <DialogTitle>
            {category ? "تعديل القسم" : "إضافة قسم جديد"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 py-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name_ar">اسم القسم</Label>
              <Input
                id="name_ar"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description_ar">الوصف</Label>
            <Textarea
              id="description_ar"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
            />
          </div>

          <div className="flex items-center justify-between space-x-2">
            <Label htmlFor="is_active">تفعيل القسم ليعمل على الموقع</Label>
            <Switch
              id="is_active"
              checked={formData.is_active}
              onCheckedChange={(checked) =>
                setFormData({ ...formData, is_active: checked })
              }
            />
          </div>

          <DialogFooter className="flex-row-reverse gap-2">
            <Button type="submit" disabled={loading}>
              {loading ? "جاري الحفظ..." : "حفظ القسم"}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => onClose()}
              disabled={loading}
            >
              إلغاء
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
