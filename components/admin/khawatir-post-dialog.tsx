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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { createKhawatirPost, updateKhawatirPost } from "@/lib/admin-api";
import { KhaterCategoryAdmin, KhaterPostAdmin } from "@/types/khawatir";
import toast from "react-hot-toast";

interface PostDialogProps {
  open: boolean;
  onClose: (refresh?: boolean) => void;
  post: KhaterPostAdmin | null;
  categories: KhaterCategoryAdmin[];
}

export function KhawatirPostDialog({
  open,
  onClose,
  post,
  categories,
}: PostDialogProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    khater_category_id: "",
    title: "",
    excerpt: "",
    is_published: true,
  });

  useEffect(() => {
    if (post) {
      setFormData({
        khater_category_id: post.khater_category_id.toString(),
        title: post.title,
        excerpt: post.excerpt || "",
        is_published: post.is_published,
      });
    } else {
      setFormData({
        khater_category_id:
          categories.length > 0 ? categories[0].id.toString() : "",
        title: "",
        excerpt: "",
        is_published: true,
      });
    }
  }, [post, open, categories]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.khater_category_id) {
      toast.error("يرجى اختيار قسم للمقالة");
      return;
    }

    setLoading(true);

    const payload = {
      khater_category_id: formData.khater_category_id,
      title: formData.title,
      excerpt: formData.excerpt,
      is_published: formData.is_published,
    };

    try {
      if (post) {
        await updateKhawatirPost(post.id, payload);
        toast.success("تم تحديث المقال بنجاح");
      } else {
        await createKhawatirPost(payload);
        toast.success("تم إضافة المقال بنجاح");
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
      <DialogContent className="sm:max-w-[600px]" dir="rtl">
        <DialogHeader>
          <DialogTitle>{post ? "تعديل المقال" : "إضافة مقال جديد"}</DialogTitle>
          <DialogDescription>
            أدخل بيانات المقال باللغتين العربية والإنجليزية، واختر القسم المناسب
          </DialogDescription>
        </DialogHeader>

        <form
          onSubmit={handleSubmit}
          className="space-y-4 py-4 max-h-[70vh] overflow-y-auto px-1"
        >
          <div className="space-y-2">
            <Label htmlFor="category">القسم</Label>
            <Select
              value={formData.khater_category_id}
              onValueChange={(val) =>
                setFormData({ ...formData, khater_category_id: val })
              }
            >
              <SelectTrigger dir="rtl">
                <SelectValue placeholder="اختر القسم" />
              </SelectTrigger>
              <SelectContent dir="rtl">
                {categories.map((cat) => (
                  <SelectItem key={cat.id} value={cat.id.toString()}>
                    {cat.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="title">عنوان المقال</Label>
              <Input
                id="title"
                required
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="excerpt">المقال</Label>
            <Textarea
              id="excerpt"
              rows={4}
              value={formData.excerpt}
              onChange={(e) =>
                setFormData({ ...formData, excerpt: e.target.value })
              }
            />
          </div>

          <div className="flex items-center justify-between space-x-2">
            <div className="space-y-0.5">
              <Label htmlFor="is_published">حالة النشر</Label>
              <p className="text-xs text-muted-foreground">
                عند تفعيل النشر سيظهر المقال فوراً على الموقع
              </p>
            </div>
            <Switch
              id="is_published"
              checked={formData.is_published}
              onCheckedChange={(checked) =>
                setFormData({ ...formData, is_published: checked })
              }
              style={{ direction: "ltr" }}
            />
          </div>

          <DialogFooter className="flex-row-reverse gap-2 border-t pt-4">
            <Button type="submit" disabled={loading}>
              {loading ? "جاري الحفظ..." : "حفظ المقال"}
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
