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
import { createAnnualProgram, updateAnnualProgram } from "@/lib/admin-api"
import { Switch } from "@/components/ui/switch"

interface AnnualProgramDialogProps {
  open: boolean
  onClose: (refresh?: boolean) => void
  program?: any
}

export function AnnualProgramDialog({ open, onClose, program }: AnnualProgramDialogProps) {
  const [formData, setFormData] = useState({
    title: "",
    title_ar: "",
    description: "",
    description_ar: "",
    year: new Date().getFullYear(),
    is_active: true,
  })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (program) {
      setFormData({
        title: program.title || program.name || "",
        title_ar: program.title_ar || program.name_ar || "",
        description: program.description || "",
        description_ar: program.description_ar || "",
        year: program.year || new Date().getFullYear(),
        is_active: program.is_active ?? true,
      })
    } else {
      setFormData({
        title: "",
        title_ar: "",
        description: "",
        description_ar: "",
        year: new Date().getFullYear(),
        is_active: true,
      })
    }
  }, [program, open])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      if (program) {
        await updateAnnualProgram(program.id, formData)
      } else {
        await createAnnualProgram(formData)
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
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{program ? "تعديل البرنامج" : "اضافة برنامج جديد"}</DialogTitle>
          <DialogDescription>{program ? "عدل تفاصيل البرنامج" : "عمل برنامج سنوي جديد"}</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="title">العنوان (انجليزي)</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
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

          <div className="space-y-2">
            <Label htmlFor="year">السنة</Label>
            <Input
              id="year"
              type="number"
              value={formData.year}
              onChange={(e) => setFormData({ ...formData, year: Number.parseInt(e.target.value) })}
              required
            />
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
              {loading ? "جار الحفظ..." : program ? "تحديث" : "اضافة"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
