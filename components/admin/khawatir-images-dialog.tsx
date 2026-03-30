"use client";

import { useState, useRef, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Trash2, Upload, Loader2 } from "lucide-react";
import {
  addKhawatirPostImages,
  deleteKhawatirPostImage,
} from "@/lib/admin-api";
import { KhaterPostAdmin, KhaterPostImage } from "@/types/khawatir";
import toast from "react-hot-toast";

interface ImagesDialogProps {
  open: boolean;
  onClose: (refresh?: boolean) => void;
  post: KhaterPostAdmin | null;
}

export function KhawatirImagesDialog({
  open,
  onClose,
  post,
}: ImagesDialogProps) {
  const [uploading, setUploading] = useState(false);
  const [images, setImages] = useState<KhaterPostImage[]>([]);
  const [loadingImages, setLoadingImages] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (post && open) {
      if (post.is_published) {
        fetchPublicImages(post.id);
      } else {
        setImages([]);
      }
    } else {
      setImages([]);
    }
  }, [post, open]);

  const fetchPublicImages = async (id: number) => {
    try {
      setLoadingImages(true);
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API}/api/v1/khawatir/posts/${id}`,
      );
      if (res.ok) {
        const data = await res.json();
        // The Public API returns { data: { ..., images: [...] } }
        if (data.data?.images) {
          setImages(data.data.images);
        }
      }
    } catch (err) {
      console.error("Failed to fetch images", err);
    } finally {
      setLoadingImages(false);
    }
  };

  if (!post) return null;

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    const formData = new FormData();
    for (let i = 0; i < files.length; i++) {
      formData.append("images[]", files[i]);
    }

    try {
      const res = await addKhawatirPostImages(post.id, formData);
      toast.success("تم رفع الصور بنجاح");

      // The add endpoint returns { message, data: [newImages] }
      // We append the new images to the list
      if (res.data && Array.isArray(res.data)) {
        setImages((prev) => [...prev, ...res.data]);
      }

      // If we couldn't fetch them (draft), this at least shows what we just added.
    } catch (error) {
      toast.error("فشل في رفع الصور");
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleDeleteImage = async (imageId: number) => {
    if (!confirm("هل أنت متأكد من حذف هذه الصورة؟")) return;

    try {
      await deleteKhawatirPostImage(imageId);
      toast.success("تم حذف الصورة");
      setImages((prev) => prev.filter((img) => img.id !== imageId));
    } catch (error) {
      toast.error("فشل في حذف الصورة");
    }
  };

  return (
    <Dialog open={open} onOpenChange={() => onClose()}>
      <DialogContent className="sm:max-w-[700px]" dir="rtl">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div>
              <DialogTitle>إدارة صور المقال</DialogTitle>
              <DialogDescription>المقال: {post.title}</DialogDescription>
            </div>
            <div className="flex gap-2">
              <input
                type="file"
                multiple
                accept="image/*"
                className="hidden"
                ref={fileInputRef}
                onChange={handleUpload}
              />
              <Button
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
                className="gap-2"
              >
                {uploading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Upload className="w-4 h-4" />
                )}
                رفع صور
              </Button>
            </div>
          </div>
        </DialogHeader>

        {!post.is_published && images.length === 0 && (
          <div className="p-4 bg-yellow-50 text-yellow-800 rounded mb-2 text-sm border border-yellow-200">
            ملاحظة: هذا المقال غير منشور (مسودة)، وبالتالي لا يمكن جلب الصور
            الموجودة سابقاً من الخادم. يمكنك فقط رؤية الصور التي تقوم برفعها
            الآن.
          </div>
        )}

        {loadingImages ? (
          <div className="flex justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4 max-h-[60vh] overflow-y-auto p-1">
            {images.length > 0 ? (
              images.map((image) => (
                <div
                  key={image.id}
                  className="relative group rounded-lg overflow-hidden border aspect-video bg-muted"
                >
                  <img
                    src={image.url}
                    alt={`صورة مقال ${post.id}`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Button
                      variant="destructive"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => handleDeleteImage(image.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full py-12 text-center border-2 border-dashed rounded-lg">
                <p className="text-muted-foreground">
                  لا توجد صور معروضة حالياً
                </p>
              </div>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
