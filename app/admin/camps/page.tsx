"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getCamps, deleteCamp } from "@/lib/admin-api";
import { Plus, Edit, Trash2, Tent } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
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
import { CampDialog } from "@/components/admin/camp-dialog";
import { Badge } from "@/components/ui/badge";
import { CampAdmin } from "@/types/camps-admin";

export default function CampsPage() {
  const [openCamps, setOpenCamps] = useState<CampAdmin[]>([]);
  const [closedCamps, setClosedCamps] = useState<CampAdmin[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedCamp, setSelectedCamp] = useState<any>(null);

  useEffect(() => {
    loadCamps();
  }, []);

  const loadCamps = async () => {
    try {
      const data = await getCamps();
      const camps = Array.isArray(data) ? data : data.data || [];
      setOpenCamps(camps.filter((c: any) => c.is_open));
      setClosedCamps(camps.filter((c: any) => !c.is_open));
    } catch (error) {
      console.log("Load camps error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (camp: any) => {
    setSelectedCamp(camp);
    setDialogOpen(true);
  };

  const handleDelete = async () => {
    if (!selectedCamp) return;
    try {
      await deleteCamp(selectedCamp.id);
      await loadCamps();
      setDeleteDialogOpen(false);
      setSelectedCamp(null);
    } catch (error) {
      console.log("Delete error:", error);
    }
  };

  const handleDialogClose = (refresh?: boolean) => {
    setDialogOpen(false);
    setSelectedCamp(null);
    if (refresh) loadCamps();
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">المخيمات</h1>
          <p className="text-muted-foreground mt-1">قم بادارة مخيماتك</p>
        </div>
        <Button onClick={() => setDialogOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          اضافة مخيم
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>جميع المخيمات</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-8 text-muted-foreground">
              جار التحميل...
            </div>
          ) : openCamps.length === 0 && closedCamps.length === 0 ? (
            <div className="text-center py-12">
              <Tent className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">لا يوجد أي مخيمات</p>
              <Button
                variant="outline"
                className="mt-4 bg-transparent"
                onClick={() => setDialogOpen(true)}
              >
                <Plus className="w-4 h-4 mr-2" />
                اضف مخيمك الأول
              </Button>
            </div>
          ) : (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-center">الاسم</TableHead>
                    <TableHead className="text-center">العنوان</TableHead>
                    <TableHead className="text-center">تاريخ البدء</TableHead>
                    <TableHead className="text-center">تاريخ الانتهاء</TableHead>
                    <TableHead className="text-center">الحالة</TableHead>
                    <TableHead className="text-center">الإجراءات</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {openCamps.map((camp) => (
                    <TableRow key={camp.id}>
                      <TableCell className="font-medium">
                        {camp.title.ar}
                      </TableCell>
                      <TableCell>
                        {camp.locations.map((l: any) => l.name.ar).join(", ")}
                      </TableCell>
                      <TableCell>{camp.start_date}</TableCell>
                      <TableCell>{camp.duration} يوم</TableCell>
                      <TableCell>
                        <Badge variant="default">نشط</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleEdit(camp)}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => {
                              setSelectedCamp(camp);
                              setDeleteDialogOpen(true);
                            }}
                          >
                            <Trash2 className="w-4 h-4 text-destructive" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                  {closedCamps.map((camp) => (
                    <TableRow key={camp.id}>
                      <TableCell className="font-medium">
                        {camp.title.ar}
                      </TableCell>
                      <TableCell>
                        {camp.locations.map((l: any) => l.name.ar).join(", ")}
                      </TableCell>
                      <TableCell>{camp.start_date}</TableCell>
                      <TableCell>{camp.duration} يوم</TableCell>
                      <TableCell>
                        <Badge variant="secondary">غير نشط</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleEdit(camp)}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => {
                              setSelectedCamp(camp);
                              setDeleteDialogOpen(true);
                            }}
                          >
                            <Trash2 className="w-4 h-4 text-destructive" />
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

      <CampDialog
        open={dialogOpen}
        onClose={handleDialogClose}
        camp={selectedCamp}
      />

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>هل أنت متأكد؟</AlertDialogTitle>
            <AlertDialogDescription>
              سيتم حذف المخيم بشكل كامل. هل تريد المتابعة؟
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>الغاء</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground"
            >
              حذف
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
