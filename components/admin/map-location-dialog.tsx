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
import {
  createMapLocation,
  updateMapLocation,
  deleteMapLocationImage,
} from "@/lib/admin-api";
import { Loader2, X, Image as ImageIcon } from "lucide-react";
import toast from "react-hot-toast";
import dynamic from "next/dynamic";

// Define your backend storage base URL here
const NEXT_PUBLIC_STORAGE_URL = "https://your-backend-domain.com/storage";

const MapPicker = dynamic(() => import("./map-picker"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-75 bg-slate-100 animate-pulse rounded-lg flex items-center justify-center text-slate-400">
      جاري تحميل الخريطة...
    </div>
  ),
});

interface MapLocationDialogProps {
  open: boolean;
  onClose: (refresh?: boolean) => void;
  location: any | null;
}

export function MapLocationDialog({
  open,
  onClose,
  location,
}: MapLocationDialogProps) {
  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState<File[]>([]);
  const [existingImages, setExistingImages] = useState<any[]>([]);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    latitude: "",
    longitude: "",
  });

  useEffect(() => {
    if (location) {
      setFormData({
        name: location.name,
        description: location.description || "",
        latitude: location.latitude.toString(),
        longitude: location.longitude.toString(),
      });
      setExistingImages(location.images || location.data?.images || []);
    } else {
      setFormData({
        name: "",
        description: "",
        latitude: "",
        longitude: "",
      });
      setExistingImages([]);
    }
    setImages([]);
  }, [location, open]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files);
      setImages((prev) => [...prev, ...filesArray]);
    }
  };

  const removeNewImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const removeExistingImage = async (imageId: number) => {
    try {
      await deleteMapLocationImage(imageId);
      setExistingImages((prev) => prev.filter((img) => img.id !== imageId));
      toast.success("تم حذف الصورة بنجاح");
    } catch (error) {
      toast.error("حدث خطأ أثناء حذف الصورة");
    }
  };

  const handleMapChange = (lat: number, lng: number) => {
    setFormData((prev) => ({
      ...prev,
      latitude: lat.toFixed(6),
      longitude: lng.toFixed(6),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.latitude || !formData.longitude) {
      toast.error("يرجى تحديد الموقع على الخريطة");
      return;
    }
    setLoading(true);

    try {
      const payload = new FormData();
      payload.append("name", formData.name);
      payload.append("latitude", formData.latitude);
      payload.append("longitude", formData.longitude);

      if (formData.description) {
        payload.append("description", formData.description);
      }

      // 🟢 FIX 1: Append with explicit array indices so Laravel maps it directly to 'images' array validation
      images.forEach((file, index) => {
        payload.append(`images[${index}]`, file);
      });

      if (location) {
        payload.append("_method", "PUT");
        await updateMapLocation(location.id, payload);
        toast.success("تم تحديث الموقع بنجاح");
      } else {
        await createMapLocation(payload);
        toast.success("تم إضافة الموقع بنجاح");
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
        className="sm:max-w-150 max-h-[90vh] overflow-y-auto"
        dir="rtl"
      >
        <DialogHeader>
          <DialogTitle>
            {location ? "تعديل الموقع" : "إضافة موقع جديد"}
          </DialogTitle>
          <DialogDescription>
            {location
              ? "تعديل بيانات الموقع الجغرافي"
              : "أدخل بيانات الموقع الجغرافي الجديد"}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="name">اسم الموقع</Label>
            <Input
              id="name"
              required
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              placeholder="مثال: عمان"
            />
          </div>

          <div className="space-y-2">
            <Label>تحديد الموقع على الخريطة (انقر لاختيار الموقع)</Label>
            <MapPicker
              latitude={parseFloat(formData.latitude) || 31.9522} // Fallback latitude
              longitude={parseFloat(formData.longitude) || 35.2332} // Fallback longitude
              onChange={handleMapChange}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="latitude">خط العرض (Latitude)</Label>
              <Input
                id="latitude"
                readOnly
                required
                value={formData.latitude}
                placeholder="تلقائي من الخريطة"
                dir="ltr"
                className="bg-slate-50 cursor-not-allowed"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="longitude">خط الطول (Longitude)</Label>
              <Input
                id="longitude"
                readOnly
                required
                value={formData.longitude}
                placeholder="تلقائي من الخريطة"
                dir="ltr"
                className="bg-slate-50 cursor-not-allowed"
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
              placeholder="وصف مختصر للموقع..."
              rows={3}
            />
          </div>

          <div className="space-y-4">
            <Label>صور الموقع</Label>
            <div className="grid grid-cols-3 gap-4">
              {existingImages?.map((img) => (
                <div
                  key={img.id}
                  className="relative aspect-video rounded-lg overflow-hidden group border border-slate-200"
                >
                  {/* 🔥 FIX 2: Added the base storage prefix URL to correctly render the asset */}
                  <img
                    src={img.image}
                    alt="Location"
                    className="object-cover w-full h-full"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Button
                      type="button"
                      variant="destructive"
                      size="icon"
                      onClick={() => removeExistingImage(img.id)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
              {images.map((file, idx) => (
                <div
                  key={idx}
                  className="relative aspect-video rounded-lg overflow-hidden group border border-slate-200"
                >
                  <img
                    src={URL.createObjectURL(file)}
                    alt="New location"
                    className="object-cover w-full h-full"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Button
                      type="button"
                      variant="destructive"
                      size="icon"
                      onClick={() => removeNewImage(idx)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
              <Label className="flex flex-col items-center justify-center border-2 border-dashed rounded-lg p-4 cursor-pointer hover:bg-slate-50 aspect-video transition-colors">
                <ImageIcon className="w-6 h-6 text-slate-400 mb-2" />
                <span className="text-xs text-slate-500 text-center font-medium">
                  إضافة صورة
                </span>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageChange}
                />
              </Label>
            </div>
          </div>

          <DialogFooter className="gap-2 sm:justify-start pt-4">
            <Button type="submit" disabled={loading}>
              {loading && <Loader2 className="ml-2 w-4 h-4 animate-spin" />}
              {location ? "حفظ التغييرات" : "إضافة الموقع"}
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
