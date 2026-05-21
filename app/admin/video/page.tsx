"use client";

import type React from "react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  getAdminVideo,
  updateAdminVideo,
  deleteAdminVideo,
} from "@/lib/admin-api";
import { Film, Save, Trash2, Globe, Sparkles } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import toast from "react-hot-toast";
import LazyYouTubeVideo from "@/components/HomePage/YTimport";

export default function AdminVideoPage() {
  const [videoUrl, setVideoUrl] = useState("");
  const [currentVideoId, setCurrentVideoId] = useState("26OneP-GMn8");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);

  useEffect(() => {
    loadVideo();
  }, []);

  const getYouTubeId = (url: string) => {
    if (!url) return null;
    if (/^[a-zA-Z0-9_-]{11}$/.test(url)) {
      return url;
    }
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return match && match[2].length === 11 ? match[2] : null;
  };

  const loadVideo = async () => {
    try {
      setLoading(true);
      const res = await getAdminVideo();
      if (res && res.success && res.data) {
        const url = res.data.video_url || "";
        setVideoUrl(url);
        const extractedId = getYouTubeId(url);
        if (extractedId) {
          setCurrentVideoId(extractedId);
        }
        if (res.data.updated_at) {
          setLastUpdated(new Date(res.data.updated_at).toLocaleString("ar-EG"));
        }
      }
    } catch (error) {
      toast.error("حدث خطأ أثناء تحميل بيانات الفيديو");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!videoUrl.trim()) {
      toast.error("يرجى إدخال رابط الفيديو");
      return;
    }

    const extractedId = getYouTubeId(videoUrl);
    if (!extractedId) {
      toast.error("رابط يوتيوب غير صالح، يرجى التحقق من الرابط");
      return;
    }

    setSaving(true);
    try {
      const res = await updateAdminVideo(videoUrl);
      if (res && res.success) {
        toast.success("تم تحديث الفيديو التعريفي بنجاح");
        setCurrentVideoId(extractedId);
        if (res.data?.updated_at) {
          setLastUpdated(new Date(res.data.updated_at).toLocaleString("ar-EG"));
        }
      } else {
        toast.error(res?.message || "فشل تحديث الفيديو");
      }
    } catch (error: any) {
      toast.error(error.message || "حدث خطأ أثناء تحديث الفيديو");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm("هل أنت متأكد من رغبتك في حذف إعدادات الفيديو والعودة للفيديو الافتراضي؟")) {
      return;
    }

    setDeleting(true);
    try {
      const res = await deleteAdminVideo();
      if (res && res.success) {
        toast.success("تم حذف الفيديو بنجاح والعودة للافتراضي");
        setVideoUrl("");
        setCurrentVideoId("26OneP-GMn8");
        setLastUpdated(null);
      } else {
        toast.error(res?.message || "فشل حذف الفيديو");
      }
    } catch (error: any) {
      toast.error(error.message || "حدث خطأ أثناء حذف الفيديو");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="p-6 space-y-6 max-w-5xl mx-auto" dir="rtl">
      <div className="flex items-center justify-between border-b border-border/60 pb-5">
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-primary to-orange-500 bg-clip-text text-transparent flex items-center gap-2">
            <Film className="w-8 h-8 text-primary" />
            الفيديو التعريفي
          </h1>
          <p className="text-muted-foreground mt-1.5 text-sm">
            إدارة وتحديث الفيديو التعريفي الرئيسي المعروض في الصفحة الرئيسية للمنصة
          </p>
        </div>
        {lastUpdated && (
          <div className="text-xs text-muted-foreground bg-muted/50 border px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-yellow-500 animate-pulse" />
            <span>آخر تحديث: {lastUpdated}</span>
          </div>
        )}
      </div>

      {loading ? (
        <Card className="border-dashed">
          <CardContent className="pt-10 pb-10 flex flex-col items-center justify-center space-y-3">
            <div className="w-8 h-8 rounded-full border-4 border-primary border-t-transparent animate-spin" />
            <div className="text-muted-foreground text-sm font-medium">
              جار تحميل إعدادات الفيديو...
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-3">
          {/* Form Settings */}
          <div className="md:col-span-2 space-y-6">
            <Card className="border border-border/80 shadow-md hover:shadow-lg transition-shadow duration-300">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg font-bold flex items-center gap-2">
                  <Globe className="w-5 h-5 text-primary" />
                  رابط الفيديو
                </CardTitle>
                <CardDescription className="text-xs">
                  أدخل رابط الفيديو من يوتيوب (مثال: https://www.youtube.com/watch?v=...)
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2.5">
                    <Label htmlFor="video_url" className="text-sm font-semibold text-foreground/80">
                      رابط فيديو يوتيوب
                    </Label>
                    <div className="relative">
                      <Input
                        id="video_url"
                        placeholder="أدخل رابط يوتيوب هنا..."
                        className="pl-4 pr-10 text-left font-sans text-sm focus-visible:ring-primary h-11 rounded-lg border-muted-foreground/30"
                        value={videoUrl}
                        onChange={(e) => setVideoUrl(e.target.value)}
                        dir="ltr"
                      />
                      <Film className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-muted-foreground/75" />
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <Button
                      type="submit"
                      disabled={saving}
                      className="flex-1 sm:flex-none sm:px-6 h-11 bg-primary hover:bg-primary/95 text-white font-medium shadow-md shadow-primary/20 hover:scale-[1.01] transition-all"
                    >
                      <Save className="w-4 h-4 ml-2" />
                      {saving ? "جاري الحفظ..." : "حفظ التغييرات"}
                    </Button>
                    
                    {videoUrl && (
                      <Button
                        type="button"
                        variant="outline"
                        disabled={deleting}
                        onClick={handleDelete}
                        className="flex-1 sm:flex-none sm:px-6 h-11 border-destructive/30 hover:border-destructive text-destructive hover:bg-destructive/5 font-medium transition-all"
                      >
                        <Trash2 className="w-4 h-4 ml-2" />
                        {deleting ? "جاري الحذف..." : "حذف والعودة للافتراضي"}
                      </Button>
                    )}
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Live Preview Card */}
          <div className="md:col-span-1">
            <Card className="border border-border/80 shadow-md overflow-hidden sticky top-6">
              <CardHeader className="bg-muted/30 border-b border-border/50 pb-3">
                <CardTitle className="text-base font-bold flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-primary" />
                  معاينة مباشرة
                </CardTitle>
                <CardDescription className="text-xs">
                  معاينة لشكل مشغل الفيديو في الصفحة الرئيسية للموقع
                </CardDescription>
              </CardHeader>
              <CardContent className="p-4 bg-muted/10">
                <div className="aspect-video bg-black rounded-xl overflow-hidden shadow-inner border border-border/60">
                  {currentVideoId ? (
                    <LazyYouTubeVideo videoId={currentVideoId} />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-muted-foreground text-xs font-medium">
                      لا يوجد فيديو محدد حالياً
                    </div>
                  )}
                </div>
                <div className="mt-3.5 text-center">
                  <span className="text-xs text-muted-foreground inline-flex items-center gap-1.5 bg-muted/65 px-3 py-1 rounded-full border border-border/40 font-mono">
                    ID: {currentVideoId}
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
