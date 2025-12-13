"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { getSettings, updateSettings } from "@/lib/admin-api"
import { SettingsIcon, Save } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

interface Setting {
  key: string
  value_ar: string
  value_en: string
}

export default function SettingsPage() {
  const [settings, setSettings] = useState<Setting[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    loadSettings()
  }, [])

  const loadSettings = async () => {
    try {
      const data = await getSettings()
      const settingsData = data.data || data.settings || []
      setSettings(settingsData)
    } catch (error) {
      console.log("[v0] Load settings error:", error)
      // Set default settings if none exist
      setSettings([
        { key: "about_us", value_ar: "", value_en: "" },
        { key: "contact_phone", value_ar: "", value_en: "" },
        { key: "contact_email", value_ar: "", value_en: "" },
        { key: "contact_address", value_ar: "", value_en: "" },
      ])
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      await updateSettings(settings)
      alert("Settings updated successfully!")
    } catch (error) {
      console.log("[v0] Update error:", error)
      alert("Failed to update settings")
    } finally {
      setSaving(false)
    }
  }

  const updateSetting = (key: string, field: "value_ar" | "value_en", value: string) => {
    setSettings((prev) => prev.map((s) => (s.key === key ? { ...s, [field]: value } : s)))
  }

  const getSetting = (key: string) => {
    return settings.find((s) => s.key === key) || { key, value_ar: "", value_en: "" }
  }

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
            <div className="text-center py-8 text-muted-foreground">جار التحميل...</div>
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
                  value={getSetting("about_us").value_ar}
                  onChange={(e) => updateSetting("about_us", "value_ar", e.target.value)}
                  rows={4}
                  dir="rtl"
                />
              </div>
              <div className="space-y-2">
                <Label>عن همم (بالانجليزية)</Label>
                <Textarea
                  value={getSetting("about_us").value_en}
                  onChange={(e) => updateSetting("about_us", "value_en", e.target.value)}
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
                    value={getSetting("contact_phone").value_ar}
                    onChange={(e) => updateSetting("contact_phone", "value_ar", e.target.value)}
                    dir="rtl"
                  />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>ايميل التواصل</Label>
                  <Input
                    type="email"
                    value={getSetting("contact_email").value_ar}
                    onChange={(e) => updateSetting("contact_email", "value_ar", e.target.value)}
                    dir="rtl"
                  />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>العنوان (بالعربية)</Label>
                  <Textarea
                    value={getSetting("contact_address").value_ar}
                    onChange={(e) => updateSetting("contact_address", "value_ar", e.target.value)}
                    rows={3}
                    dir="rtl"
                  />
                </div>
                <div className="space-y-2">
                  <Label>العنوان (بالانجليزية)</Label>
                  <Textarea
                    value={getSetting("contact_address").value_en}
                    onChange={(e) => updateSetting("contact_address", "value_en", e.target.value)}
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
  )
}
