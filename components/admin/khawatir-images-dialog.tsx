"use client";

import { useState, useRef } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Plus, Trash2, Upload, Loader2, X } from "lucide-react";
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
  const fileInputRef = useRef<HTMLInputElement>(null);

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
      await addKhawatirPostImages(post.id, formData);
      toast.success("تم رفع الصور بنجاح");
      onClose(true); // Signal refresh but actually we might want to just reload the post images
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
      onClose(true);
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
              <DialogDescription>المقال: {post.title.ar}</DialogDescription>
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

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4 max-h-[60vh] overflow-y-auto p-1">
          {post.images && post.images.length > 0 ? (
            post.images.map((image) => (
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
                لا توجد صور لهذا المقال حالياً
              </p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
