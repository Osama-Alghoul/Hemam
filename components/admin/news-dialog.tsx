"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { createNews, updateNews } from "@/lib/admin-api";
import { Loader2, Upload, X } from "lucide-react";
import toast from "react-hot-toast";
import { NewsItem } from "@/types/news";
import Image from "next/image";

const STORAGE_URL = process.env.NEXT_PUBLIC_STORAGE || "";

interface NewsDialogProps {
  open: boolean;
  onClose: (refresh?: boolean) => void;
  newsItem: NewsItem | null;
}

export function NewsDialog({ open, onClose, newsItem }: NewsDialogProps) {
  const [loading, setLoading] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [actionText, setActionText] = useState("");
  const [actionUrl, setActionUrl] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  useEffect(() => {
    if (newsItem) {
      setTitle(newsItem.title);
      setContent(newsItem.content);
      setActionText(newsItem.action_text || "");
      setActionUrl(newsItem.action_url || "");

      if (newsItem.image) {
        setImagePreview(
          newsItem.image.startsWith("http")
            ? newsItem.image
            : `${STORAGE_URL}/${newsItem.image}`,
        );
      } else {
        setImagePreview(null);
      }
      setImageFile(null);
    } else {
      setTitle("");
      setContent("");
      setActionText("");
      setActionUrl("");
      setImageFile(null);
      setImagePreview(null);
    }
  }, [newsItem, open]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("content", content);
      if (actionText) formData.append("action_text", actionText);
      if (actionUrl) formData.append("action_url", actionUrl);

      if (imageFile) {
        formData.append("image", imageFile);
      }

      if (newsItem) {
        await updateNews(newsItem.id, formData);
        toast.success("تم تحديث الخبر بنجاح");
      } else {
        await createNews(formData);
        toast.success("تم إضافة الخبر بنجاح");
      }
      onClose(true);
    } catch (error) {
      console.error(error);
      toast.error("حدث خطأ أثناء الحفظ");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(val) => !val && onClose()}>
      <DialogContent
        className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto"
        dir="rtl"
      >
        <DialogHeader>
          <DialogTitle>
            {newsItem ? "تعديل الخبر" : "إضافة خبر جديد"}
          </DialogTitle>
          <DialogDescription>
            {newsItem ? "تعديل محتوى الخبر" : "أدخل بيانات الخبر الجديد"}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="title">عنوان الخبر</Label>
            <Input
              id="title"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="عنوان الخبر..."
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="content">المحتوى</Label>
            <Textarea
              id="content"
              required
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="تفاصيل الخبر..."
              rows={5}
            />
          </div>

          <div className="space-y-2">
            <Label>الصورة البارزة</Label>
            <div className="flex flex-col gap-4">
              {imagePreview && (
                <div className="relative w-full h-48 bg-slate-100 rounded-lg overflow-hidden border">
                  <Image
                    src={imagePreview}
                    alt="Preview"
                    fill
                    className="object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setImageFile(null);
                      setImagePreview(null);
                    }}
                    className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                  >
                    <X size={16} />
                  </button>
                </div>
              )}
              <div className="relative">
                <Input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                  id="image-upload"
                />
                <Label
                  htmlFor="image-upload"
                  className="flex items-center justify-center gap-2 w-full h-12 border-2 border-dashed border-slate-300 rounded-lg cursor-pointer hover:border-primary hover:bg-slate-50 transition-colors"
                >
                  <Upload className="w-4 h-4 text-slate-500" />
                  <span className="text-slate-500 font-medium">
                    {imagePreview ? "تغيير الصورة" : "رفع صورة"}
                  </span>
                </Label>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="action_text">نص الزر (اختياري)</Label>
              <Input
                id="action_text"
                value={actionText}
                onChange={(e) => setActionText(e.target.value)}
                placeholder="مثال: سجل الآن"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="action_url">رابط الزر (اختياري)</Label>
              <Input
                id="action_url"
                value={actionUrl}
                onChange={(e) => setActionUrl(e.target.value)}
                placeholder="https://..."
                dir="ltr"
              />
            </div>
          </div>

          <DialogFooter className="gap-2 sm:justify-start pt-4">
            <Button type="submit" disabled={loading}>
              {loading && <Loader2 className="ml-2 w-4 h-4 animate-spin" />}
              {newsItem ? "حفظ التغييرات" : "نشر الخبر"}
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
