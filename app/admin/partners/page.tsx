"use client";

import type React from "react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  getAdminPartners,
  createAdminPartner,
  deleteAdminPartner,
} from "@/lib/admin-api";
import { Plus, Trash2, Handshake, Upload, HelpCircle, ArrowUpDown } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import toast from "react-hot-toast";

interface Partner {
  id: number;
  name: string;
  image_url: string;
  order_index: number;
}

export default function AdminPartnersPage() {
  const [partners, setPartners] = useState<Partner[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedPartner, setSelectedPartner] = useState<Partner | null>(null);

  // Form states
  const [name, setName] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [orderIndex, setOrderIndex] = useState(1);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadPartners();
  }, []);

  const loadPartners = async () => {
    try {
      setLoading(true);
      const res = await getAdminPartners();
      // Sort partners by order_index ascending
      const sortedPartners = (res.data || res).sort(
        (a: Partner, b: Partner) => a.order_index - b.order_index
      );
      setPartners(sortedPartners);
    } catch (error) {
      toast.error("حدث خطأ أثناء تحميل الشركاء");
    } finally {
      setLoading(false);
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const resetForm = () => {
    setName("");
    setImageFile(null);
    setImagePreview(null);
    setOrderIndex(1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("يرجى إدخال اسم الشريك");
      return;
    }
    if (!imageFile) {
      toast.error("يرجى اختيار شعار الشريك");
      return;
    }

    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("image", imageFile);
      formData.append("order_index", orderIndex.toString());

      const res = await createAdminPartner(formData);
      if (res && res.success) {
        toast.success("تم إضافة الشريك بنجاح");
        setDialogOpen(false);
        resetForm();
        loadPartners();
      } else {
        toast.error(res?.message || "حدث خطأ أثناء إضافة الشريك");
      }
    } catch (error: any) {
      toast.error(error.message || "حدث خطأ أثناء الاتصال بالسيرفر");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!selectedPartner) return;
    try {
      const res = await deleteAdminPartner(selectedPartner.id);
      if (res && res.success) {
        toast.success("تم حذف الشريك بنجاح");
        setDeleteDialogOpen(false);
        setSelectedPartner(null);
        loadPartners();
      } else {
        toast.error(res?.message || "فشل حذف الشريك");
      }
    } catch (error: any) {
      toast.error(error.message || "حدث خطأ أثناء حذف الشريك");
    }
  };

  return (
    <div className="p-6 space-y-6 max-w-6xl mx-auto" dir="rtl">
      <div className="flex items-center justify-between border-b border-border/60 pb-5">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            شركاء النجاح
          </h1>
          <p className="text-muted-foreground mt-1.5 text-sm">
            إدارة وعرض شعارات شركاء النجاح في الصفحة الرئيسية للمنصة
          </p>
        </div>
        <Button
          onClick={() => {
            resetForm();
            setDialogOpen(true);
          }}
          className="bg-primary hover:bg-primary/95 text-white font-medium shadow-md shadow-primary/20 hover:scale-[1.02] transition-transform"
        >
          <Plus className="w-4.5 h-4.5 ml-1.5" />
          إضافة شريك جديد
        </Button>
      </div>

      <Card className="border border-border/80 shadow-md">
        <CardHeader className="pb-3 flex flex-row items-center justify-between space-y-0">
          <CardTitle className="text-lg font-bold">جميع الشركاء</CardTitle>
          <span className="text-xs text-muted-foreground bg-muted px-2.5 py-1 rounded-full border">
            العدد الإجمالي: {partners.length}
          </span>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-10 flex flex-col items-center justify-center space-y-3">
              <div className="w-7 h-7 rounded-full border-4 border-primary border-t-transparent animate-spin" />
              <div className="text-muted-foreground text-sm">جار تحميل الشركاء...</div>
            </div>
          ) : partners.length === 0 ? (
            <div className="text-center py-14 border border-dashed rounded-xl bg-muted/10">
              <Handshake className="w-12 h-12 mx-auto text-muted-foreground/50 mb-3" />
              <p className="text-muted-foreground font-medium">لا يوجد شركاء نجاح مضافين حالياً</p>
              <Button
                variant="outline"
                className="mt-4 bg-transparent border-primary/30 hover:border-primary text-primary hover:bg-primary/5"
                onClick={() => setDialogOpen(true)}
              >
                <Plus className="w-4 h-4 ml-1.5" />
                أضف الشريك الأول
              </Button>
            </div>
          ) : (
            <div className="rounded-xl border border-border/85 overflow-hidden">
              <Table>
                <TableHeader className="bg-muted/40">
                  <TableRow>
                    <TableHead className="text-right font-bold text-foreground/80 w-16">ترتيب</TableHead>
                    <TableHead className="text-right font-bold text-foreground/80">الشعار</TableHead>
                    <TableHead className="text-right font-bold text-foreground/80">الاسم</TableHead>
                    <TableHead className="text-center font-bold text-foreground/80 w-32">الإجراءات</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {partners.map((partner) => (
                    <TableRow key={partner.id} className="hover:bg-muted/15 transition-colors">
                      <TableCell className="font-semibold text-muted-foreground">
                        <span className="bg-muted px-2 py-0.5 rounded text-xs border">
                          {partner.order_index}
                        </span>
                      </TableCell>
                      <TableCell>
                        <div className="relative w-12 h-12 rounded-full overflow-hidden border bg-white flex items-center justify-center shadow-sm">
                          <img
                            src={partner.image_url}
                            alt={partner.name}
                            className="object-contain w-full h-full p-0.5"
                          />
                        </div>
                      </TableCell>
                      <TableCell className="font-semibold text-foreground/90">{partner.name}</TableCell>
                      <TableCell className="text-center">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => {
                            setSelectedPartner(partner);
                            setDeleteDialogOpen(true);
                          }}
                          className="hover:text-destructive hover:bg-destructive/10 transition-colors w-9 h-9"
                        >
                          <Trash2 className="w-4.5 h-4.5" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Add Partner Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-md" dir="rtl">
          <DialogHeader className="text-right">
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <Handshake className="w-5.5 h-5.5 text-primary" />
              إضافة شريك جديد
            </DialogTitle>
            <DialogDescription className="text-xs">
              أدخل تفاصيل الشريك الجديد وقم برفع شعاره.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4 pt-2">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-sm font-semibold">اسم الشريك</Label>
              <Input
                id="name"
                placeholder="أدخل اسم الشركة أو الجهة الشريكة..."
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="focus-visible:ring-primary h-10 border-muted-foreground/35"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="order_index" className="text-sm font-semibold flex items-center gap-1">
                  <ArrowUpDown className="w-3.5 h-3.5 text-muted-foreground" />
                  رقم الترتيب
                </Label>
                <Input
                  id="order_index"
                  type="number"
                  min={1}
                  value={orderIndex}
                  onChange={(e) => setOrderIndex(Math.max(1, parseInt(e.target.value) || 1))}
                  required
                  className="focus-visible:ring-primary h-10 border-muted-foreground/35"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-semibold">شعار الشريك</Label>
              <div className="flex items-center gap-4">
                <label className="flex flex-col items-center justify-center w-32 h-32 border-2 border-dashed border-muted-foreground/30 hover:border-primary/50 rounded-xl cursor-pointer hover:bg-primary/5 transition-all group overflow-hidden relative">
                  {imagePreview ? (
                    <img src={imagePreview} alt="Preview" className="w-full h-full object-contain p-2" />
                  ) : (
                    <div className="flex flex-col items-center justify-center p-3 text-center space-y-1.5">
                      <Upload className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
                      <span className="text-xxs text-muted-foreground font-medium">اختر صورة</span>
                    </div>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>
                <div className="text-xs text-muted-foreground space-y-1 max-w-[200px]">
                  <p className="font-semibold text-foreground/70">متطلبات الصورة:</p>
                  <p>• يفضل أن تكون بخلفية شفافة PNG</p>
                  <p>• أبعاد مربعة أو مستطيلة متناسقة</p>
                </div>
              </div>
            </div>

            <DialogFooter className="gap-2 sm:gap-0 pt-4 border-t border-border/60">
              <Button
                type="submit"
                disabled={submitting}
                className="bg-primary hover:bg-primary/95 text-white font-medium px-6 h-10 shadow-sm"
              >
                {submitting ? "جاري الإضافة..." : "حفظ الشريك"}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => setDialogOpen(false)}
                className="h-10"
              >
                إلغاء
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Alert */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent dir="rtl">
          <AlertDialogHeader className="text-right">
            <AlertDialogTitle className="text-lg font-bold flex items-center gap-2 text-destructive">
              <Trash2 className="w-5.5 h-5.5" />
              تأكيد حذف الشريك
            </AlertDialogTitle>
            <AlertDialogDescription className="text-sm">
              هل أنت متأكد من رغبتك في حذف الشريك <strong className="text-foreground">{selectedPartner?.name}</strong>؟
              هذا الإجراء سيقوم بإزالة الشعار من الصفحة الرئيسية بشكل نهائي.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="gap-2 sm:gap-0 mt-3 border-t pt-4">
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive hover:bg-destructive/90 text-destructive-foreground font-medium px-6 h-10 shadow-sm"
            >
              نعم، احذف الشريك
            </AlertDialogAction>
            <AlertDialogCancel
              onClick={() => {
                setDeleteDialogOpen(false);
                setSelectedPartner(null);
              }}
              className="h-10"
            >
              إلغاء
            </AlertDialogCancel>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
