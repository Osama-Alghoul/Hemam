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
import { getAdminMapLocations, deleteMapLocation } from "@/lib/admin-api";
import { Plus, Pencil, Trash2, MapPin, Loader2 } from "lucide-react";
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
import { MapLocationDialog } from "@/components/admin/map-location-dialog";

export default function MapLocationsAdminPage() {
  const [locations, setLocations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Selection for deletion
  const [deleteId, setDeleteId] = useState<number | null>(null);

  // Selection for editing
  const [selectedLocation, setSelectedLocation] = useState<any | null>(null);

  // Dialog visibility
  const [dialogOpen, setDialogOpen] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const data = await getAdminMapLocations();
      setLocations(data);
    } catch (error) {
      console.error("Load map locations error:", error);
      toast.error("فشل في تحميل البيانات");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (location: any) => {
    setSelectedLocation(location);
    setDialogOpen(true);
  };

  const handleCreate = () => {
    setSelectedLocation(null);
    setDialogOpen(true);
  };

  const handleDialogClose = (refresh?: boolean) => {
    setDialogOpen(false);
    setSelectedLocation(null);
    if (refresh) loadData();
  };

  const handleDelete = async () => {
    if (!deleteId) return;

    try {
      await deleteMapLocation(deleteId);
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
          <h1 className="text-3xl font-bold tracking-tight">إدارة الخريطة</h1>
          <p className="text-muted-foreground mt-1">
            إدارة مواقع الأنشطة والفعاليات على الخريطة
          </p>
        </div>
        <Button onClick={handleCreate} className="gap-2">
          <Plus className="w-4 h-4" />
          إضافة موقع
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>كل المناطق</CardTitle>
          <CardDescription>
            قائمة بجميع المناطق المعروضة على خريطة الموقع
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : locations.length === 0 ? (
            <div className="text-center py-12 border rounded-lg border-dashed">
              <MapPin className="w-12 h-12 mx-auto text-muted-foreground opacity-20 mb-3" />
              <p className="text-muted-foreground">لا توجد مواقع مضافة</p>
            </div>
          ) : (
            <div className="rounded-md border overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-center">الاسم</TableHead>
                    <TableHead className="text-center" dir="ltr">
                      Latitude
                    </TableHead>
                    <TableHead className="text-center" dir="ltr">
                      Longitude
                    </TableHead>
                    <TableHead className="text-center">الوصف</TableHead>
                    <TableHead className="text-center">الإجراءات</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {locations?.map((loc) => (
                    <TableRow key={loc.id}>
                      <TableCell className="font-semibold">
                        {loc.name}
                      </TableCell>
                      <TableCell className="text-center" dir="ltr">
                        {loc.latitude}
                      </TableCell>
                      <TableCell className="text-center" dir="ltr">
                        {loc.longitude}
                      </TableCell>
                      <TableCell className="max-w-xs truncate text-muted-foreground">
                        {loc.description || "-"}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center justify-center gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleEdit(loc)}
                          >
                            <Pencil className="w-4 h-4 text-primary" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-destructive"
                            onClick={() => setDeleteId(loc.id)}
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

      <MapLocationDialog
        open={dialogOpen}
        onClose={handleDialogClose}
        location={selectedLocation}
      />

      <AlertDialog
        open={!!deleteId}
        onOpenChange={(open) => !open && setDeleteId(null)}
      >
        <AlertDialogContent dir="rtl">
          <AlertDialogHeader>
            <AlertDialogTitle>هل أنت متأكد من الحذف؟</AlertDialogTitle>
            <AlertDialogDescription>
              هذا الإجراء لا يمكن التراجع عنه. سيتم حذف الموقع نهائياً.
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
