"use client";

import { useEffect, useState } from "react";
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
import {
  getActivityRequests,
  markActivityRequestRead,
  deleteActivityRequest,
} from "@/lib/admin-api";
import {
  Trash2,
  FileCheck,
  Loader2,
  CheckCircle,
  Clock,
  Mail,
  Phone,
  Search,
  Download,
} from "lucide-react";
import toast from "react-hot-toast";
import * as XLSX from "xlsx";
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

export default function ProgramsApplicationsPage() {
  const [requests, setRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const data = await getActivityRequests();
      setRequests(Array.isArray(data) ? data : data.data || []);
    } catch (error) {
      console.error("Load applications error:", error);
      toast.error("فشل في تحميل الطلبات");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteActivityRequest(deleteId);
      toast.success("تم الحذف بنجاح");
      setRequests(requests.filter((r) => r.id !== deleteId));
    } catch (error) {
      toast.error("حدث خطأ أثناء الحذف");
    } finally {
      setDeleteId(null);
    }
  };

  const handleMarkRead = async (id: number) => {
    try {
      await markActivityRequestRead(id);
      setRequests(
        requests.map((r) => (r.id === id ? { ...r, is_read: true } : r)),
      );
      toast.success("تم تحديد الطلب كمقروء");
    } catch (error) {
      console.error(error);
    }
  };

  const filteredRequests = requests.filter(
    (req) =>
      req.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      req.activity?.title?.ar
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      req.phone?.includes(searchTerm),
  );

  const handleDownload = () => {
    if (filteredRequests.length === 0) {
      toast.error("لا توجد بيانات للتصدير");
      return;
    }

    const dataToExport = filteredRequests.map((req) => ({
      "الرقم التعريفي": req.id,
      "اسم البرنامج":
        req.activity?.title?.ar || req.activity?.title || "غير معروف",
      "اسم المتقدم": req.name,
      العمر: req.age,
      الجنس: req.gender === "male" ? "ذكر" : "أنثى",
      "رقم الجوال": req.phone,
      "البريد الإلكتروني":
        req.email === "no-email@provided.com" ? "-" : req.email,
      "تاريخ الطلب": new Date(req.created_at).toLocaleDateString("ar-EG"),
      ملاحظات: req.notes || "",
    }));

    const worksheet = XLSX.utils.json_to_sheet(dataToExport);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Tasks");
    // Generate filename with timestamp
    const fileName = `Applications_${new Date().toISOString().slice(0, 10)}.xlsx`;
    XLSX.writeFile(workbook, fileName);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">طلبات البرامج</h1>
          <p className="text-muted-foreground mt-1">
            إدارة طلبات التسجيل في البرامج والأنشطة
          </p>
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <div className="relative w-full md:w-72">
            <Search className="absolute right-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="بحث بالاسم أو البرنامج..."
              className="pr-9"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button
            variant="outline"
            onClick={handleDownload}
            title="تصدير الى Excel"
          >
            <Download className="w-4 h-4 ml-2" />
            تصدير
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>جميع الطلبات</CardTitle>
          <CardDescription>
            قائمة بجميع الطلبات المقدمة من الموقع
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : filteredRequests.length === 0 ? (
            <div className="text-center py-12 border rounded-lg border-dashed">
              <FileCheck className="w-12 h-12 mx-auto text-muted-foreground opacity-20 mb-3" />
              <p className="text-muted-foreground">لا توجد طلبات</p>
            </div>
          ) : (
            <div className="rounded-md border overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>البرنامج</TableHead>
                    <TableHead>المتقدم</TableHead>
                    <TableHead>التواصل</TableHead>
                    <TableHead>المعلومات</TableHead>
                    <TableHead className="hidden md:table-cell">
                      التاريخ
                    </TableHead>
                    <TableHead className="text-center">الإجراءات</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredRequests.map((req) => (
                    <TableRow
                      key={req.id}
                      className={req.is_read ? "" : "bg-slate-50"}
                    >
                      <TableCell className="font-semibold text-primary">
                        {req.activity?.title.ar || "برنامج محذوف"}
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="font-medium">{req.name}</span>
                          <span className="text-xs text-muted-foreground">
                            {req.age} سنة -{" "}
                            {req.gender === "male" ? "ذكر" : "أنثى"}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col gap-1 text-sm">
                          <div className="flex items-center gap-2">
                            <Phone className="w-3 h-3 text-muted-foreground" />
                            <span dir="ltr" className="text-right">
                              {req.phone}
                            </span>
                          </div>
                          {req.email &&
                            req.email !== "no-email@provided.com" && (
                              <div className="flex items-center gap-2">
                                <Mail className="w-3 h-3 text-muted-foreground" />
                                <span>{req.email}</span>
                              </div>
                            )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <span
                          className="text-xs text-muted-foreground line-clamp-2"
                          title={req.notes}
                        >
                          {req.notes || "-"}
                        </span>
                      </TableCell>
                      <TableCell className="hidden md:table-cell text-muted-foreground">
                        <div className="flex items-center gap-2">
                          {req.is_read ? (
                            <CheckCircle className="w-3 h-3 text-green-500" />
                          ) : (
                            <Clock className="w-3 h-3 text-orange-500" />
                          )}
                          {new Date(req.created_at).toLocaleDateString("ar-EG")}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center justify-center gap-2">
                          {!req.is_read && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleMarkRead(req.id)}
                              title="تحديد كمقروء"
                            >
                              <CheckCircle className="w-4 h-4 text-green-600" />
                            </Button>
                          )}
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-destructive"
                            onClick={() => setDeleteId(req.id)}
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

      <AlertDialog
        open={!!deleteId}
        onOpenChange={(open) => !open && setDeleteId(null)}
      >
        <AlertDialogContent dir="rtl">
          <AlertDialogHeader>
            <AlertDialogTitle>هل أنت متأكد من الحذف؟</AlertDialogTitle>
            <AlertDialogDescription>
              سيتم حذف هذا الطلب نهائياً.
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
