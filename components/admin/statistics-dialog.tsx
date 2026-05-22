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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  addStatistic,
  updateStatistic,
  getStatisticsIcons,
} from "@/lib/admin-api";
import {
  Users,
  Building2,
  GraduationCap,
  MessageSquare,
  Briefcase,
  Heart,
  Calendar,
  Lightbulb,
  Target,
  Award,
  BookOpen,
  Plus,
  Pencil,
  Trash2,
  Loader2,
  Handshake,
  Trophy,
} from "lucide-react";
import toast from "react-hot-toast";

export interface StatisticItem {
  id?: number;
  title: string;
  count: string;
  icon_name: string;
  created_at?: string;
  updated_at?: string;
}

interface StatisticsDialogProps {
  open: boolean;
  onClose: (refresh?: boolean) => void;
  statisticItem: StatisticItem | null;
}

const iconMap: Record<string, React.ElementType> = {
  Users,
  Building2,
  GraduationCap,
  MessageSquare,
  Briefcase,
  Heart,
  Calendar,
  Lightbulb,
  Target,
  Award,
  BookOpen,
  Plus,
  Pencil,
  Trash2,
  Loader2,
  Handshake,
  Trophy,
};

export function StatisticsDialog({
  open,
  onClose,
  statisticItem,
}: StatisticsDialogProps) {
  const [loading, setLoading] = useState(false);
  const [icons, setIcons] = useState<string[]>([]);
  const [title, setTitle] = useState("");
  const [count, setCount] = useState("");
  const [iconName, setIconName] = useState("");
  const [loadingIcons, setLoadingIcons] = useState(true);

  useEffect(() => {
    if (open) {
      loadIcons();
      if (statisticItem) {
        setTitle(statisticItem.title);
        setCount(statisticItem.count);
        setIconName(statisticItem.icon_name);
      } else {
        setTitle("");
        setCount("");
        setIconName("");
      }
    }
  }, [open, statisticItem]);

  const loadIcons = async () => {
    try {
      setLoadingIcons(true);
      const data = await getStatisticsIcons();
      setIcons(data.icons || []);
    } catch (error) {
      toast.error("فشل في تحميل الأيقونات");
    } finally {
      setLoadingIcons(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !count.trim() || !iconName) {
      toast.error("يرجى ملء جميع الحقول");
      return;
    }

    setLoading(true);
    try {
      const data = {
        title: title.trim(),
        count: count.trim(),
        icon_name: iconName,
      };

      if (statisticItem?.id) {
        await updateStatistic(statisticItem.id, data);
        toast.success("تم تحديث الإحصائية بنجاح");
      } else {
        await addStatistic(data);
        toast.success("تم إضافة الإحصائية بنجاح");
      }

      onClose(true);
    } catch (error: any) {
      toast.error(error.message || "حدث خطأ أثناء حفظ الإحصائية");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setTitle("");
    setCount("");
    setIconName("");
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {statisticItem ? "تعديل الإحصائية" : "إضافة إحصائية جديدة"}
          </DialogTitle>
          <DialogDescription>
            {statisticItem
              ? "قم بتحديث تفاصيل الإحصائية"
              : "أضف إحصائية جديدة للعرض على الموقع"}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">العنوان</Label>
            <Input
              id="title"
              placeholder="مثال: عدد المستفيدين"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="count">العدد</Label>
            <Input
              id="count"
              placeholder="مثال: 500"
              value={count}
              onChange={(e) => setCount(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="icon">الأيقونة</Label>
            <Select value={iconName} onValueChange={setIconName}>
              <SelectTrigger id="icon" disabled={loadingIcons}>
                <SelectValue placeholder="اختر الأيقونة" />
              </SelectTrigger>
              <SelectContent>
                {icons.length > 0 ? (
                  icons.map((icon) => (
                    <SelectItem key={icon} value={icon}>
                      {(() => {
                        const IconComponent = iconMap[icon];
                        return IconComponent ? (
                          <IconComponent className="w-5 h-5 mx-auto" />
                        ) : null;
                      })()}
                    </SelectItem>
                  ))
                ) : (
                  <SelectItem value="no-icons" disabled>
                    لا توجد أيقونات متاحة
                  </SelectItem>
                )}
              </SelectContent>
            </Select>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={handleCancel}
              disabled={loading}
            >
              إلغاء
            </Button>
            <Button type="submit" disabled={loading}>
              {loading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              {statisticItem?.id ? "تحديث" : "إضافة"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
