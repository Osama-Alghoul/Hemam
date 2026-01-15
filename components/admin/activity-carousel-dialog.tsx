"use client";

import React, { useEffect, useState, useRef } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  Plus,
  Trash2,
  X,
  Upload,
  Loader2,
  Image as ImageIcon,
} from "lucide-react";
import {
  getActivityImages,
  addActivityImage,
  deleteActivityImage,
} from "@/lib/admin-api";
import toast from "react-hot-toast";

interface CarouselDialogProps {
  open: boolean;
  onClose: () => void;
  activityId: number | null;
  activityTitle: string;
}

interface ActivityImage {
  id: number;
  url: string;
}

export function ActivityCarouselDialog({
  open,
  onClose,
  activityId,
  activityTitle,
}: CarouselDialogProps) {
  const [images, setImages] = useState<ActivityImage[]>([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open && activityId) {
      loadImages();
    }
  }, [open, activityId]);

  const loadImages = async () => {
    if (!activityId) return;
    try {
      setLoading(true);
      const response = await getActivityImages(activityId);
      setImages(response.data || []);
    } catch (error) {
      console.error("Failed to load carousel images:", error);
      toast.error("فشل في تحميل صور الكاروسيل");
    } finally {
      setLoading(false);
    }
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || !activityId || files.length === 0) return;

    const formData = new FormData();
    for (let i = 0; i < files.length; i++) {
      formData.append("images[]", files[i]);
    }

    try {
      setUploading(true);
      await addActivityImage(activityId, formData);
      toast.success("تم رفع الصور بنجاح");
      loadImages();
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch (error) {
      console.error("Upload error:", error);
      toast.error("حدث خطأ أثناء رفع الصور");
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (imageId: number) => {
    try {
      await deleteActivityImage(imageId);
      toast.success("تم حذف الصورة بنجاح");
      setImages((prev) => prev.filter((img) => img.id !== imageId));
    } catch (error) {
      console.error("Delete error:", error);
      toast.error("حدث خطأ أثناء حذف الصورة");
    }
  };

  return (
    <Dialog open={open} onOpenChange={(val) => !val && onClose()}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <ImageIcon className="w-5 h-5 text-primary" />
            إدارة صور الكاروسيل: {activityTitle}
          </DialogTitle>
          <DialogDescription>
            أضف أو احذف الصور التي تظهر في معرض البرنامج
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="flex items-center justify-between">
            <h3 className="font-medium">الصور الحالية ({images.length})</h3>
            <Button
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              size="sm"
              className="gap-2"
            >
              {uploading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Upload className="w-4 h-4" />
              )}
              رفع صور جديدة
            </Button>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleUpload}
              multiple
              accept="image/*"
              className="hidden"
            />
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
              <Loader2 className="w-10 h-10 animate-spin mb-4 text-primary/50" />
              <p>جارِ تحميل الصور...</p>
            </div>
          ) : images.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 border-2 border-dashed rounded-lg bg-muted/30">
              <ImageIcon className="w-12 h-12 text-muted-foreground/30 mb-2" />
              <p className="text-muted-foreground">
                لا توجد صور في الكاروسيل حالياً
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {images.map((img) => (
                <div
                  key={img.id}
                  className="group relative aspect-square rounded-lg overflow-hidden border bg-muted"
                >
                  <img
                    src={img.url}
                    alt="Carousel"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Button
                      variant="destructive"
                      size="icon"
                      className="h-8 w-8 rounded-full"
                      onClick={() => handleDelete(img.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
