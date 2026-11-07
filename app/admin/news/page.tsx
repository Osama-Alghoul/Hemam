"use client";

import { useEffect, useState } from "react";
import { useEditDeepLink } from "@/hooks/use-edit-deep-link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { getAdminNews, deleteNews } from "@/lib/admin-api";
import {
  Plus,
  Pencil,
  Trash2,
  Newspaper,
  Loader2,
  ExternalLink,
} from "lucide-react";
import toast from "react-hot-toast";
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
import { NewsDialog } from "@/components/admin/news-dialog";
import { NewsItem } from "@/types/news";
import Image from "next/image";
import Link from "next/link";

const STORAGE_URL = process.env.NEXT_PUBLIC_STORAGE || "";

export default function NewsAdminPage() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const data = await getAdminNews();
      // Handle different response formats (resource wrapper)
      const newsArray = Array.isArray(data) ? data : data.data || [];
      setNews(newsArray);
    } catch (error) {
      console.error("Load news error:", error);
      toast.error("فشل في تحميل الأخبار");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (item: NewsItem) => {
    setSelectedNews(item);
    setDialogOpen(true);
  };

  // ?edit=<id> from the public site's shortcut.
  useEditDeepLink(loading, news, handleEdit);

  const handleCreate = () => {
    setSelectedNews(null);
    setDialogOpen(true);
  };

  const handleDialogClose = (refresh?: boolean) => {
    setDialogOpen(false);
    setSelectedNews(null);
    if (refresh) loadData();
  };

  const handleDelete = async () => {
    if (!deleteId) return;

    try {
      await deleteNews(deleteId);
      toast.success("تم الحذف بنجاح");
      loadData();
    } catch (error) {
      toast.error("حدث خطأ أثناء الحذف");
    } finally {
      setDeleteId(null);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">إدارة الأخبار</h1>
          <p className="text-muted-foreground mt-1">
            إضافة وتعديل أخبار وفعاليات المركز
          </p>
        </div>
        <Button onClick={handleCreate} className="gap-2">
          <Plus className="w-4 h-4" />
          إضافة خبر
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>الأخبار المنشورة</CardTitle>
          <CardDescription>قائمة بجميع الأخبار والمقالات</CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : news.length === 0 ? (
            <div className="text-center py-12 border rounded-lg border-dashed">
              <Newspaper className="w-12 h-12 mx-auto text-muted-foreground opacity-20 mb-3" />
              <p className="text-muted-foreground">لا توجد أخبار مضافة</p>
            </div>
          ) : (
            <div className="rounded-md border overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[80px]">الصورة</TableHead>
                    <TableHead className="text-center">العنوان</TableHead>
                    <TableHead className="hidden md:table-cell text-center">
                      التاريخ
                    </TableHead>
                    <TableHead className="text-center w-[120px]">
                      الإجراءات
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {news.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>
                        <div className="relative w-12 h-12 rounded-md overflow-hidden bg-slate-100">
                          {item.image ? (
                            <Image
                              src={item.image_url || "/placeholder.svg"}
                              alt={item.title}
                              fill
                              className="object-cover"
                            />
                          ) : (
                            <Newspaper className="w-6 h-6 m-auto mt-3 text-slate-300" />
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="font-semibold text-center">
                        <div className="flex flex-col">
                          <span>{item.title}</span>
                          <span className="text-xs text-muted-foreground font-normal line-clamp-1 md:hidden">
                            {new Date(
                              item.created_at || new Date(),
                            ).toLocaleDateString("ar-EG")}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="hidden md:table-cell text-muted-foreground text-center">
                        {new Date(
                          item.created_at || new Date(),
                        ).toLocaleDateString("ar-EG")}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center justify-center gap-2">
                          <Link href={`/news/${item.id}`} target="_blank">
                            <Button variant="ghost" size="icon" title="عرض">
                              <ExternalLink className="w-4 h-4 text-slate-400" />
                            </Button>
                          </Link>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleEdit(item)}
                          >
                            <Pencil className="w-4 h-4 text-primary" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-destructive"
                            onClick={() => setDeleteId(item.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      <NewsDialog
        open={dialogOpen}
        onClose={handleDialogClose}
        newsItem={selectedNews}
      />

      <AlertDialog
        open={!!deleteId}
        onOpenChange={(open) => !open && setDeleteId(null)}
      >
        <AlertDialogContent dir="rtl">
          <AlertDialogHeader>
            <AlertDialogTitle>هل أنت متأكد من الحذف؟</AlertDialogTitle>
            <AlertDialogDescription>
              سيتم حذف الخبر نهائياً من الموقع.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="flex-row-reverse justify-start gap-2">
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-white hover:bg-destructive/90"
            >
              تأكيد الحذف
            </AlertDialogAction>
            <AlertDialogCancel>إلغاء</AlertDialogCancel>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
