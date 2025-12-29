"use client";

import type React from "react";

import { useState, useEffect, useRef } from "react";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { createCamp, updateCamp, getCamp } from "@/lib/admin-api";
import { Switch } from "@/components/ui/switch";
import { X, Upload, Plus, AlertCircle } from "lucide-react";
import toast from "react-hot-toast";
import { CampAdmin } from "@/types/camps-admin";

interface CampDialogProps {
  open: boolean;
  onClose: (refresh?: boolean) => void;
  camp?: CampAdmin;
}

export function CampDialog({ open, onClose, camp }: CampDialogProps) {
  const [formData, setFormData] = useState({
    title_ar: "",
    description_ar: "",
    about_ar: "",
    age_range: "",
    start_date: "",
    duration: 0,
    capacity: 0,
    is_open: true,
    status: "upcoming" as "upcoming" | "ongoing" | "completed",
  });
  const [mainImage, setMainImage] = useState<File | null>(null);
  const [mainImagePreview, setMainImagePreview] = useState<string>("");
  const [galleryImages, setGalleryImages] = useState<File[]>([]);
  const [existingImages, setExistingImages] = useState<
    Array<{ id: number; url: string; order: number }>
  >([]);
  const [locations, setLocations] = useState<Array<{ name_ar: string }>>([
    { name_ar: "" },
  ]);
  const [learnings, setLearnings] = useState<Array<{ title_ar: string }>>([
    { title_ar: "" },
  ]);
  const [activities, setActivities] = useState<
    Array<{ title_ar: string; description_ar: string }>
  >([{ title_ar: "", description_ar: "" }]);
  const [loading, setLoading] = useState(false);
  const mainImageRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const fetchCampDetails = async () => {
      if (camp?.id && open) {
        setLoading(true);
        try {
          const detailedCamp = await getCamp(camp.id);
          const data = detailedCamp.data || detailedCamp;

          setFormData({
            title_ar: data.title?.ar || data.title_ar || "",
            description_ar: data.description?.ar || data.description_ar || "",
            about_ar: data.about?.ar || data.about_ar || "",
            age_range: data.age_range || "",
            start_date: data.start_date || "",
            duration: data.duration || 0,
            capacity: data.capacity || 0,
            is_open: data.is_open ?? true,
            status: data.status || "upcoming",
          });
          setMainImagePreview(data.main_image || "");
          setLocations(
            data.locations?.length > 0
              ? data.locations.map((l: any) => ({
                  name_ar: l.name?.ar || l.name_ar || "",
                }))
              : [{ name_ar: "" }]
          );
          setLearnings(
            data.learnings?.length > 0
              ? data.learnings.map((l: any) => ({
                  title_ar: l.title?.ar || l.title_ar || "",
                }))
              : [{ title_ar: "" }]
          );
          setActivities(
            data.activities?.length > 0
              ? data.activities.map((a: any) => ({
                  title_ar: a.title?.ar || a.title_ar || "",
                  description_ar: a.description?.ar || a.description_ar || "",
                }))
              : [{ title_ar: "", description_ar: "" }]
          );
          // Load existing gallery images
          setExistingImages(data.images || []);
        } catch (error) {
          console.error("Error fetching camp details:", error);
          toast.error("فشل في جلب تفاصيل المخيم");
        } finally {
          setLoading(false);
        }
      }
    };

    if (camp) {
      fetchCampDetails();
    } else {
      setFormData({
        title_ar: "",
        description_ar: "",
        about_ar: "",
        age_range: "",
        start_date: "",
        duration: 0,
        capacity: 0,
        is_open: true,
        status: "upcoming",
      });
      setMainImagePreview("");
      setMainImage(null);
      setGalleryImages([]);
      setExistingImages([]);
      setLocations([{ name_ar: "" }]);
      setLearnings([{ title_ar: "" }]);
      setActivities([{ title_ar: "", description_ar: "" }]);
    }
  }, [camp, open]);

  const handleMainImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setMainImage(file);
      const url = URL.createObjectURL(file);
      setMainImagePreview(url);
    }
  };

  const removeMainImage = () => {
    setMainImage(null);
    setMainImagePreview("");
    if (mainImageRef.current) {
      mainImageRef.current.value = "";
    }
  };

  const handleGalleryImagesChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (e.target.files) {
      setGalleryImages(Array.from(e.target.files));
    }
  };

  const removeExistingImage = (id: number) => {
    setExistingImages(existingImages.filter((img) => img.id !== id));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Basic validation
    if (!camp && !mainImage) {
      toast.error("يرجى اختيار صورة رئيسية للمخيم");
      return;
    }

    // File size validation (2MB limit as per backend)
    const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB
    if (mainImage && mainImage.size > MAX_FILE_SIZE) {
      toast.error("حجم الصورة الرئيسية يجب أن لا يتجاوز 2 ميجابايت");
      return;
    }

    for (const file of galleryImages) {
      if (file.size > MAX_FILE_SIZE) {
        toast.error(`حجم الصورة "${file.name}" يتجاوز 2 ميجابايت`);
        return;
      }
    }

    setLoading(true);
    try {
      const data = new FormData();
      data.append("title_ar", formData.title_ar);
      data.append("description_ar", formData.description_ar);
      data.append("about_ar", formData.about_ar);
      data.append("age_range", formData.age_range);
      data.append("start_date", formData.start_date);
      data.append("duration", formData.duration.toString());
      data.append("capacity", formData.capacity.toString());
      data.append("is_open", formData.is_open ? "1" : "0");
      data.append("status", formData.status);

      if (camp) {
        data.append("_method", "PATCH");
      }

      if (mainImage) {
        data.append("main_image", mainImage);
      }

      // Locations
      locations.forEach((location, index) => {
        if (location.name_ar) {
          data.append(`locations[${index}][name_ar]`, location.name_ar);
        }
      });

      // Learnings
      learnings.forEach((learning, index) => {
        if (learning.title_ar) {
          data.append(`learnings[${index}][title_ar]`, learning.title_ar);
        }
      });

      // Activities
      activities.forEach((activity, index) => {
        if (activity.title_ar) {
          data.append(`activities[${index}][title_ar]`, activity.title_ar);
          data.append(
            `activities[${index}][description_ar]`,
            activity.description_ar
          );
        }
      });

      // Gallery images - send new images
      galleryImages.forEach((file, index) => {
        // Correctly append images so Laravel sees them as an array of files
        data.append(`images[${index}]`, file);
      });

      // Send existing image IDs to keep (when editing)
      if (camp && existingImages.length > 0) {
        existingImages.forEach((img, index) => {
          data.append(`existing_images[${index}]`, img.id.toString());
        });
      }

      let response;
      if (camp) {
        response = await updateCamp(camp.id, data);
      } else {
        response = await createCamp(data);
      }

      if (response.errors) {
        // Handle Laravel validation errors
        const firstError = Object.values(response.errors)[0] as string[];
        toast.error(firstError[0] || "يرجى التأكد من البيانات المدخلة");
        return;
      }

      toast.success(
        camp ? "تم تحديث بيانات المخيم بنجاح" : "تم اضافة المخيم بنجاح"
      );
      onClose(true);
    } catch (error) {
      console.log("Save error:", error);
      toast.error("حدث خطأ غير متوقع أثناء الحفظ");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={() => onClose()}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{camp ? "تعديل المخيم" : "اضافة مخيم جديد"}</DialogTitle>
          <DialogDescription>
            {camp ? "تعديل بيانات المخيم" : "عمل مخيم جديد"}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6">
          {loading && !formData.title_ar ? (
            <div className="flex items-center justify-center p-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
              <span className="mr-3">جار جلب البيانات...</span>
            </div>
          ) : (
            <>
              {/* Main Image */}
              <div className="space-y-2">
                <Label>الصورة الرئيسية</Label>
                <div className="flex flex-col items-center gap-4 p-4 border-2 border-dashed rounded-lg">
                  {mainImagePreview ? (
                    <div className="relative w-full max-w-sm aspect-video">
                      <img
                        src={mainImagePreview}
                        alt="Preview"
                        className="rounded-md"
                      />
                      <Button
                        type="button"
                        variant="destructive"
                        size="icon"
                        className="absolute top-2 right-2 h-6 w-6"
                        onClick={removeMainImage}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ) : (
                    <div
                      className="flex flex-col items-center justify-center w-full h-32 cursor-pointer bg-muted/50 hover:bg-muted/70 rounded-md transition-colors"
                      onClick={() => mainImageRef.current?.click()}
                    >
                      <Upload className="h-8 w-8 text-muted-foreground mb-2" />
                      <span className="text-sm text-muted-foreground">
                        اضغط لرفع الصورة الرئيسية
                      </span>
                    </div>
                  )}
                  <input
                    ref={mainImageRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleMainImageChange}
                  />
                </div>
              </div>

              {/* Basic Info */}
              <div className="space-y-2">
                <Label htmlFor="title_ar">اسم المخيم</Label>
                <Input
                  id="title_ar"
                  value={formData.title_ar}
                  onChange={(e) =>
                    setFormData({ ...formData, title_ar: e.target.value })
                  }
                  required
                  dir="rtl"
                  placeholder="مخيم صيف 2025"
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
                  placeholder="مخيم تدريبي صيفي..."
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="about_ar">عن المخيم</Label>
                <Textarea
                  id="about_ar"
                  value={formData.about_ar}
                  onChange={(e) =>
                    setFormData({ ...formData, about_ar: e.target.value })
                  }
                  rows={3}
                  dir="rtl"
                  placeholder="مخيم شامل لتطوير المهارات..."
                />
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="age_range">الفئة العمرية</Label>
                  <Input
                    id="age_range"
                    value={formData.age_range}
                    onChange={(e) =>
                      setFormData({ ...formData, age_range: e.target.value })
                    }
                    placeholder="14-17"
                    dir="ltr"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="start_date">تاريخ البدء</Label>
                  <Input
                    id="start_date"
                    type="date"
                    value={formData.start_date}
                    onChange={(e) =>
                      setFormData({ ...formData, start_date: e.target.value })
                    }
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="duration">المدة (أيام)</Label>
                  <Input
                    id="duration"
                    type="number"
                    value={formData.duration}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        duration: Number.parseInt(e.target.value) || 0,
                      })
                    }
                    required
                    min="1"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="capacity">عدد المشاركين</Label>
                  <Input
                    id="capacity"
                    type="number"
                    value={formData.capacity}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        capacity: Number.parseInt(e.target.value) || 0,
                      })
                    }
                    required
                    min="1"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="status">الحالة</Label>
                  <Select
                    value={formData.status}
                    onValueChange={(value: any) =>
                      setFormData({ ...formData, status: value })
                    }
                  >
                    <SelectTrigger id="status">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="upcoming">قادم</SelectItem>
                      <SelectItem value="ongoing">جاري</SelectItem>
                      <SelectItem value="completed">منتهي</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Locations */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label>المواقع</Label>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      setLocations([...locations, { name_ar: "" }])
                    }
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    اضافة موقع
                  </Button>
                </div>
                <div className="space-y-2">
                  {locations.map((location, index) => (
                    <div key={index} className="flex gap-2">
                      <Input
                        value={location.name_ar}
                        onChange={(e) => {
                          const newLocations = [...locations];
                          newLocations[index].name_ar = e.target.value;
                          setLocations(newLocations);
                        }}
                        placeholder="القدس"
                        dir="rtl"
                      />
                      {locations.length > 1 && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() =>
                            setLocations(
                              locations.filter((_, i) => i !== index)
                            )
                          }
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Learnings */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label>ماذا سيتعلم المشاركون</Label>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      setLearnings([...learnings, { title_ar: "" }])
                    }
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    اضافة
                  </Button>
                </div>
                <div className="space-y-2">
                  {learnings.map((learning, index) => (
                    <div key={index} className="flex gap-2">
                      <Input
                        value={learning.title_ar}
                        onChange={(e) => {
                          const newLearnings = [...learnings];
                          newLearnings[index].title_ar = e.target.value;
                          setLearnings(newLearnings);
                        }}
                        placeholder="مهارات القيادة"
                        dir="rtl"
                      />
                      {learnings.length > 1 && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() =>
                            setLearnings(
                              learnings.filter((_, i) => i !== index)
                            )
                          }
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Activities */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label>الأنشطة</Label>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      setActivities([
                        ...activities,
                        { title_ar: "", description_ar: "" },
                      ])
                    }
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    اضافة نشاط
                  </Button>
                </div>
                <div className="space-y-3">
                  {activities.map((activity, index) => (
                    <div
                      key={index}
                      className="p-4 border rounded-lg space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <Label>نشاط {index + 1}</Label>
                        {activities.length > 1 && (
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            onClick={() =>
                              setActivities(
                                activities.filter((_, i) => i !== index)
                              )
                            }
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        )}
                      </div>
                      <Input
                        value={activity.title_ar}
                        onChange={(e) => {
                          const newActivities = [...activities];
                          newActivities[index].title_ar = e.target.value;
                          setActivities(newActivities);
                        }}
                        placeholder="ورشة القيادة"
                        dir="rtl"
                      />
                      <Textarea
                        value={activity.description_ar}
                        onChange={(e) => {
                          const newActivities = [...activities];
                          newActivities[index].description_ar = e.target.value;
                          setActivities(newActivities);
                        }}
                        placeholder="ورشة تفاعلية..."
                        dir="rtl"
                        rows={2}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Gallery Images */}
              <div className="space-y-4">
                <Label htmlFor="gallery">صور المعرض</Label>

                {/* Existing Images */}
                {existingImages.length > 0 && (
                  <div className="space-y-2">
                    <Label className="text-sm text-muted-foreground">
                      الصور الحالية ({existingImages.length})
                    </Label>
                    <div className="grid grid-cols-4 gap-4">
                      {existingImages.map((img) => (
                        <div
                          key={img.id}
                          className="relative group aspect-square rounded-lg overflow-hidden border"
                        >
                          <img
                            src={img.url}
                            alt="Gallery"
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

                {/* New Images Upload */}
                <div className="flex items-center gap-2">
                  <Input
                    id="gallery"
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleGalleryImagesChange}
                    className="flex-1"
                  />
                  <Upload className="w-5 h-5 text-muted-foreground" />
                </div>
                {galleryImages.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {galleryImages.map((file, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-2 px-3 py-1.5 bg-muted rounded-md text-sm"
                      >
                        <span className="truncate max-w-[150px]">
                          {file.name}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setGalleryImages(
                              galleryImages.filter((_, i) => i !== index)
                            )
                          }
                          className="text-muted-foreground hover:text-destructive"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Is Open */}
              <div className="flex items-center gap-2">
                <Switch
                  id="is_open"
                  checked={formData.is_open}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, is_open: checked })
                  }
                  style={{ direction: "ltr" }}
                />
                <Label htmlFor="is_open">مفتوح للتسجيل</Label>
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
                  {loading ? "جار الحفظ..." : camp ? "تحديث" : "اضافة"}
                </Button>
              </DialogFooter>
            </>
          )}
        </form>
      </DialogContent>
    </Dialog>
  );
}
