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
import { createMapLocation, updateMapLocation } from "@/lib/admin-api";
import { Loader2, MapPin } from "lucide-react";
import toast from "react-hot-toast";
import dynamic from "next/dynamic";

const MapPicker = dynamic(() => import("./map-picker"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[300px] bg-slate-100 animate-pulse rounded-lg flex items-center justify-center text-slate-400">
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
    } else {
      setFormData({
        name: "",
        description: "",
        latitude: "",
        longitude: "",
      });
    }
  }, [location, open]);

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
      const payload = {
        name: formData.name,
        description: formData.description,
        latitude: parseFloat(formData.latitude),
        longitude: parseFloat(formData.longitude),
      };

      if (location) {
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
        className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto"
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
              latitude={parseFloat(formData.latitude)}
              longitude={parseFloat(formData.longitude)}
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
