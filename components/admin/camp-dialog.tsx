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
import { createCamp, updateCamp } from "@/lib/admin-api"
import { Switch } from "@/components/ui/switch"

interface CampDialogProps {
  open: boolean
  onClose: (refresh?: boolean) => void
  camp?: any
}

export function CampDialog({ open, onClose, camp }: CampDialogProps) {
  const [formData, setFormData] = useState({
    name: "",
    name_ar: "",
    description: "",
    description_ar: "",
    location: "",
    location_ar: "",
    start_date: "",
    end_date: "",
    capacity: 0,
    price: 0,
    is_active: true,
  })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (camp) {
      setFormData({
        name: camp.name || camp.title || "",
        name_ar: camp.name_ar || camp.title_ar || "",
        description: camp.description || "",
        description_ar: camp.description_ar || "",
        location: camp.location || "",
        location_ar: camp.location_ar || "",
        start_date: camp.start_date || "",
        end_date: camp.end_date || "",
        capacity: camp.capacity || 0,
        price: camp.price || 0,
        is_active: camp.is_active ?? true,
      })
    } else {
      setFormData({
        name: "",
        name_ar: "",
        description: "",
        description_ar: "",
        location: "",
        location_ar: "",
        start_date: "",
        end_date: "",
        capacity: 0,
        price: 0,
        is_active: true,
      })
    }
  }, [camp, open])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      if (camp) {
        await updateCamp(camp.id, formData)
      } else {
        await createCamp(formData)
      }
      onClose(true)
    } catch (error) {
      console.log("Save error:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={() => onClose()}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{camp ? "تعديل المخيم" : "اضافة مخيم جديد"}</DialogTitle>
          <DialogDescription>{camp ? "تعديل بيانات المخيم" : "عمل مخيم جديد"}</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">الاسم (الانجليزي)</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="name_ar">الاسم (العربي)</Label>
              <Input
                id="name_ar"
                value={formData.name_ar}
                onChange={(e) => setFormData({ ...formData, name_ar: e.target.value })}
                dir="rtl"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">الوصف (انجليزي)</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description_ar">الوصف (عربي)</Label>
            <Textarea
              id="description_ar"
              value={formData.description_ar}
              onChange={(e) => setFormData({ ...formData, description_ar: e.target.value })}
              rows={3}
              dir="rtl"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="location">العنوان (انجليزي)</Label>
              <Input
                id="location"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="location_ar">العنوان (عربي)</Label>
              <Input
                id="location_ar"
                value={formData.location_ar}
                onChange={(e) => setFormData({ ...formData, location_ar: e.target.value })}
                dir="rtl"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="start_date">تاريخ البدء</Label>
              <Input
                id="start_date"
                type="date"
                value={formData.start_date}
                onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="end_date">تاريخ الانتهاء</Label>
              <Input
                id="end_date"
                type="date"
                value={formData.end_date}
                onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="capacity">عدد المشاركين</Label>
              <Input
                id="capacity"
                type="number"
                value={formData.capacity}
                onChange={(e) => setFormData({ ...formData, capacity: Number.parseInt(e.target.value) })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="price">السعر</Label>
              <Input
                id="price"
                type="number"
                step="0.01"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: Number.parseFloat(e.target.value) })}
                required
              />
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
              الغاء
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "جار الحفظ..." : camp ? "تحديث" : "اضافة"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
