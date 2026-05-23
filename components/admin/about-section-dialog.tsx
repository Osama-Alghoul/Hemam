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
import {
  createAboutSection,
  updateAboutSection,
} from "@/lib/admin-api";
import { Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import { AboutSection } from "@/types/about-section";

interface AboutSectionDialogProps {
  open: boolean;
  onClose: (refresh?: boolean) => void;
  section: AboutSection | null;
}

export function AboutSectionDialog({
  open,
  onClose,
  section,
}: AboutSectionDialogProps) {
  const [loading, setLoading] = useState(false);
  const [text, setText] = useState("");

  useEffect(() => {
    if (section) {
      setText(section.text);
    } else {
      setText("");
    }
  }, [section, open]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!text.trim()) {
      toast.error("الرجاء إدخال العنوان");
      return;
    }

    setLoading(true);

    try {

      if (section) {
        await updateAboutSection(section.id, text);
        toast.success("تم تحديث القسم بنجاح");
      } else {
        await createAboutSection(text);
        toast.success("تم إضافة القسم بنجاح");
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
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>
            {section ? "تعديل الهدف" : "إضافة هدف جديد"}
          </DialogTitle>
          <DialogDescription>
            {section
              ? "قم بتعديل الهدف"
              : "أضف هدف جديد لصفحة من نحن"}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">الهدف</Label>
            <Input
              id="title"
              placeholder="أدخل الهدف"
              value={text}
              onChange={(e) => setText(e.target.value)}
              disabled={loading}
              dir="rtl"
            />
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onClose()}
              disabled={loading}
            >
              إلغاء
            </Button>
            <Button type="submit" disabled={loading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {section ? "تحديث" : "إضافة"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
