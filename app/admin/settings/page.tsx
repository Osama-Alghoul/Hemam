"use client";

import type React from "react";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getSettings, updateSettings } from "@/lib/admin-api";
import { SettingsIcon, Save } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import { useToast } from "@/components/ui/use-toast";
import { SiteSetting } from "@/types/settings-admin";

export default function SettingsPage() {
  const [settings, setSettings] = useState<SiteSetting[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const data = await getSettings();
      // The API returns the array directly or in a .data property
      const settingsData = Array.isArray(data)
        ? data
        : data.data || data.settings || [];
      setSettings(settingsData);
    } catch (error) {
      console.log("Load settings error:", error);
      toast({
        title: "خطأ",
        description: "فشل في تحميل الإعدادات",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      // Map to the format the backend expects: settings.*.value_ar, settings.*.value_en
      const payload = settings.map((s) => ({
        key: s.key,
        value_ar: s.value.ar,
        value_en: s.value.en,
      }));

      const response = await updateSettings(payload);

      if (response.errors) {
        toast({
          title: "خطأ في البيانات",
          description: "يرجى التأكد من صحة البيانات المدخلة",
          variant: "destructive",
        });
        return;
      }

      toast({
        title: "تم بنجاح",
        description: "تم تحديث الإعدادات بنجاح",
      });
    } catch (error) {
      console.log("Update error:", error);
      toast({
        title: "خطأ",
        description: "حدث خطأ غير متوقع",
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  const updateSetting = (
    key: string,
    locale: "ar" | "en",
    newValue: string
  ) => {
    setSettings((prev) =>
      prev.map((s) =>
        s.key === key ? { ...s, value: { ...s.value, [locale]: newValue } } : s
      )
    );
  };

  const getSetting = (key: string): SiteSetting => {
    return (
      settings.find((s) => s.key === key) || {
        id: 0,
        key,
        value: { ar: "", en: "" },
        type: "text",
        group: "general",
        updated_at: "",
      }
    );
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">الاعدادات</h1>
        </div>
      </div>

      {loading ? (
        <Card>
          <CardContent className="pt-6">
            <div className="text-center py-8 text-muted-foreground">
              جار التحميل...
            </div>
          </CardContent>
        </Card>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <SettingsIcon className="w-5 h-5" />
                معلومات المنصة
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>عن همم (بالعربية)</Label>
                <Textarea
                  value={getSetting("about_us").value.ar}
                  onChange={(e) =>
                    updateSetting("about_us", "ar", e.target.value)
                  }
                  rows={4}
                  dir="rtl"
                />
              </div>
              <div className="space-y-2">
                <Label>عن همم (بالانجليزية)</Label>
                <Textarea
                  value={getSetting("about_us").value.en}
                  onChange={(e) =>
                    updateSetting("about_us", "en", e.target.value)
                  }
                  rows={4}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>معلومات التواصل</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>رقم الهاتف</Label>
                  <Input
                    value={getSetting("contact_phone").value.ar}
                    onChange={(e) =>
                      updateSetting("contact_phone", "ar", e.target.value)
                    }
                    dir="rtl"
                  />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>ايميل التواصل</Label>
                  <Input
                    type="email"
                    value={getSetting("contact_email").value.ar}
                    onChange={(e) =>
                      updateSetting("contact_email", "ar", e.target.value)
                    }
                    dir="rtl"
                  />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>العنوان (بالعربية)</Label>
                  <Textarea
                    value={getSetting("site_name").value.ar}
                    onChange={(e) =>
                      updateSetting("site_name", "ar", e.target.value)
                    }
                    rows={3}
                    dir="rtl"
                  />
                </div>
                <div className="space-y-2">
                  <Label>العنوان (بالانجليزية)</Label>
                  <Textarea
                    value={getSetting("site_name").value.en}
                    onChange={(e) =>
                      updateSetting("site_name", "en", e.target.value)
                    }
                    rows={3}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Button type="submit" disabled={saving} size="lg">
            <Save className="w-4 h-4 mr-2" />
            {saving ? "جاري الحفظ..." : "حفظ التعديلات"}
          </Button>
        </form>
      )}
    </div>
  );
}
