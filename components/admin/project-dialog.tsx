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
import { createProject, updateProject } from "@/lib/admin-api"
import { Switch } from "@/components/ui/switch"
import { X, Upload } from "lucide-react"

interface ProjectDialogProps {
  open: boolean
  onClose: (refresh?: boolean) => void
  project?: any
}

export function ProjectDialog({ open, onClose, project }: ProjectDialogProps) {
  const [formData, setFormData] = useState({
    title: "",
    title_ar: "",
    description: "",
    description_ar: "",
    is_active: true,
  })
  const [files, setFiles] = useState<File[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (project) {
      setFormData({
        title: project.title || project.name || "",
        title_ar: project.title_ar || project.name_ar || "",
        description: project.description || "",
        description_ar: project.description_ar || "",
        is_active: project.is_active ?? true,
      })
    } else {
      setFormData({
        title: "",
        title_ar: "",
        description: "",
        description_ar: "",
        is_active: true,
      })
      setFiles([])
    }
  }, [project, open])

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const data = new FormData()
      data.append("title", formData.title)
      data.append("title_ar", formData.title_ar)
      data.append("description", formData.description)
      data.append("description_ar", formData.description_ar)
      data.append("is_active", formData.is_active.toString())

      if (project) {
        data.append("_method", "PUT")
      }

      files.forEach((file, index) => {
        data.append(`images[${index}]`, file)
      })

      if (project) {
        await updateProject(project.id, data)
      } else {
        await createProject(data)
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
          <DialogTitle>{project ? "تعديل المشروع" : "اضافة مشروع"}</DialogTitle>
          <DialogDescription>{project ? "تعديل تفاصيل المشروع" : "اضافة مشروع جديد"}</DialogDescription>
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
            <Label htmlFor="images">صور المشروع</Label>
            <div className="flex items-center gap-2">
              <Input id="images" type="file" multiple accept="image/*" onChange={handleFileChange} className="flex-1" />
              <Upload className="w-5 h-5 text-muted-foreground" />
            </div>
            {files.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {files.map((file, index) => (
                  <div key={index} className="flex items-center gap-2 px-3 py-1.5 bg-muted rounded-md text-sm">
                    <span className="truncate max-w-[200px]">{file.name}</span>
                    <button
                      type="button"
                      onClick={() => setFiles(files.filter((_, i) => i !== index))}
                      className="text-muted-foreground hover:text-destructive"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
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
              {loading ? "جار الحفظ..." : project ? "تحديث" : "اضافة"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
