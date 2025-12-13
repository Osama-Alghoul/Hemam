"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { createTrainer, updateTrainer } from "@/lib/admin-api"
import { Switch } from "@/components/ui/switch"
import { Upload } from "lucide-react"

interface TrainerDialogProps {
  open: boolean
  onClose: (refresh?: boolean) => void
  trainer?: any
}

export function TrainerDialog({ open, onClose, trainer }: TrainerDialogProps) {
  const [formData, setFormData] = useState({
    name: "",
    name_ar: "",
    title: "",
    title_ar: "",
    bio: "",
    bio_ar: "",
    specialty: "",
    email: "",
    phone: "",
    experience_years: 0,
    is_active: true,
  })
  const [image, setImage] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (trainer) {
      setFormData({
        name: trainer.name || "",
        name_ar: trainer.name_ar || "",
        title: trainer.title || "",
        title_ar: trainer.title_ar || "",
        bio: trainer.bio || "",
        bio_ar: trainer.bio_ar || "",
        specialty: trainer.specialty || trainer.field || "",
        email: trainer.email || "",
        phone: trainer.phone || "",
        experience_years: trainer.experience_years || 0,
        is_active: trainer.is_active ?? true,
      })
    } else {
      setFormData({
        name: "",
        name_ar: "",
        title: "",
        title_ar: "",
        bio: "",
        bio_ar: "",
        specialty: "",
        email: "",
        phone: "",
        experience_years: 0,
        is_active: true,
      })
      setImage(null)
    }
  }, [trainer, open])

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setImage(e.target.files[0])
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const data = new FormData()
      data.append("name", formData.name)
      data.append("name_ar", formData.name_ar)
      data.append("title", formData.title)
      data.append("title_ar", formData.title_ar)
      data.append("bio", formData.bio)
      data.append("bio_ar", formData.bio_ar)
      data.append("specialty", formData.specialty)
      data.append("email", formData.email)
      data.append("phone", formData.phone)
      data.append("experience_years", formData.experience_years.toString())
      data.append("is_active", formData.is_active.toString())

      if (trainer) {
        data.append("_method", "PUT")
      }

      if (image) {
        data.append("image", image)
      }

      if (trainer) {
        await updateTrainer(trainer.id, data)
      } else {
        await createTrainer(data)
      }
      onClose(true)
    } catch (error) {
      console.log("[v0] Save error:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={() => onClose()}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{trainer ? "Edit Trainer" : "Add New Trainer"}</DialogTitle>
          <DialogDescription>{trainer ? "Update trainer details" : "Add a new trainer to your team"}</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">الاسم (انجليزي)</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="name_ar">الاسم (عربي)</Label>
              <Input
                id="name_ar"
                value={formData.name_ar}
                onChange={(e) => setFormData({ ...formData, name_ar: e.target.value })}
                dir="rtl"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="title">العنوان (انجليزي)</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Senior Trainer"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="title_ar">العنوان (عربي)</Label>
              <Input
                id="title_ar"
                value={formData.title_ar}
                onChange={(e) => setFormData({ ...formData, title_ar: e.target.value })}
                dir="rtl"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="bio">البايو (انجليزي)</Label>
            <Textarea
              id="bio"
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="bio_ar">البايو (عربي)</Label>
            <Textarea
              id="bio_ar"
              value={formData.bio_ar}
              onChange={(e) => setFormData({ ...formData, bio_ar: e.target.value })}
              rows={3}
              dir="rtl"
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="specialty">التخصص</Label>
              <Input
                id="specialty"
                value={formData.specialty}
                onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}
                placeholder="Leadership Training"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">الايميل</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">الجوال</Label>
              <Input
                id="phone"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="experience_years">سنين الخبرة</Label>
              <Input
                id="experience_years"
                type="number"
                value={formData.experience_years}
                onChange={(e) => setFormData({ ...formData, experience_years: Number.parseInt(e.target.value) })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="image">الصورة الشخصية</Label>
              <div className="flex items-center gap-2">
                <Input id="image" type="file" accept="image/*" onChange={handleImageChange} className="flex-1" />
                <Upload className="w-5 h-5 text-muted-foreground" />
              </div>
              {image && <p className="text-sm text-muted-foreground mt-1">{image.name}</p>}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Switch
              id="is_active"
              checked={formData.is_active}
              onCheckedChange={(checked) => setFormData({ ...formData, is_active: checked })}
            />
            <Label htmlFor="is_active">نشط</Label>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onClose()} disabled={loading}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "جار الحفظ..." : trainer ? "تحديث" : "اضافة"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
