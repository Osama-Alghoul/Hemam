"use client";

import { useEditDeepLink } from "@/hooks/use-edit-deep-link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getPrograms, getProgram, deleteProgram } from "@/lib/admin-api";
import { Plus, Edit, Trash2, Calendar, Image as ImageIcon } from "lucide-react";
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
import { ProgramDialog } from "@/components/admin/program-dialog";
import { ActivityCarouselDialog } from "@/components/admin/activity-carousel-dialog";
import { Badge } from "@/components/ui/badge";
import { ProgramAdmin, ProgramAdminAll } from "@/types/programs-admin";

export default function AnnualProgramsPage() {
  const [programs, setPrograms] = useState<ProgramAdminAll[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState<ProgramAdmin | null>(
    null,
  );
  const [loadingId, setLoadingId] = useState<number | null>(null);
  const [carouselOpen, setCarouselOpen] = useState(false);
  const [carouselActivity, setCarouselActivity] = useState<{
    id: number;
    title: string;
  } | null>(null);

  useEffect(() => {
    loadPrograms();
  }, []);

  const loadPrograms = async () => {
    try {
      const data = await getPrograms();
      setPrograms(data.data);
    } catch (error) {
      console.log("Load programs error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = async (program: any) => {
    setLoadingId(program.id);
    try {
      const response = await getProgram(program.id);
      setSelectedProgram(response.data);
      setDialogOpen(true);
    } catch (error) {
      console.log("Load program error:", error);
    } finally {
      setLoadingId(null);
    }
  };

  // ?edit=<id> from the public site's shortcut.
  useEditDeepLink(loading, programs, handleEdit);

  const handleDelete = async () => {
    if (!selectedProgram) return;
    try {
      await deleteProgram(selectedProgram.id);
      await loadPrograms();
      setDeleteDialogOpen(false);
      setSelectedProgram(null);
    } catch (error) {
      console.log("Delete error:", error);
    }
  };

  const handleDialogClose = (refresh?: boolean) => {
    setDialogOpen(false);
    setSelectedProgram(null);
    if (refresh) loadPrograms();
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">البرامج السنوية</h1>
          <p className="text-muted-foreground mt-1">قم بادارة برامجك السنوية</p>
        </div>
        <Button onClick={() => setDialogOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          اضف برنامج
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>جميع البرامج</CardTitle>
          <CardDescription>عرض وادارة جميع البرامج</CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-8 text-muted-foreground">
              جار التحميل...
            </div>
          ) : programs.length === 0 ? (
            <div className="text-center py-12">
              <Calendar className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">لا يوجد أي برامج</p>
              <Button
                variant="outline"
                className="mt-4 bg-transparent"
                onClick={() => setDialogOpen(true)}
              >
                <Plus className="w-4 h-4 mr-2" />
                اضف برنامجك الأول
              </Button>
            </div>
          ) : (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-center">العنوان</TableHead>
                    <TableHead className="text-center">الوصف</TableHead>
                    <TableHead className="text-center">الموسم</TableHead>
                    <TableHead className="text-center">الصورة</TableHead>
                    <TableHead className="text-center">الحالة</TableHead>
                    <TableHead className="text-center">الإجراءات</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {programs.map((program) => (
                    <TableRow key={program.id}>
                      <TableCell className="font-medium">
                        {program.title.ar}
                      </TableCell>
                      <TableCell className="max-w-md truncate">
                        {program.description.ar}
                      </TableCell>
                      <TableCell className="text-center">
                        {program.season ? (
                          <Badge
                            variant={
                              program.season === "summer"
                                ? "default"
                                : "secondary"
                            }
                          >
                            {program.season === "summer" ? "صيف" : "شتاء"}
                          </Badge>
                        ) : (
                          <span className="text-muted-foreground text-sm">
                            غير محدد
                          </span>
                        )}
                      </TableCell>
                      <TableCell>
                        <img
                          src={program.image}
                          alt={program.title.ar}
                          className="w-24"
                        />
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={program.is_open ? "default" : "secondary"}
                        >
                          {program.is_open ? "نشط" : "غير نشط"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-center">
                        <div className="flex items-center justify-center gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => {
                              setCarouselActivity({
                                id: program.id,
                                title: program.title.ar,
                              });
                              setCarouselOpen(true);
                            }}
                            title="إدارة الكاروسيل"
                          >
                            <ImageIcon className="w-4 h-4 text-blue-500" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleEdit(program)}
                            disabled={loadingId === program.id}
                          >
                            {loadingId === program.id ? (
                              <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                            ) : (
                              <Edit className="w-4 h-4" />
                            )}
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => {
                              setSelectedProgram(program);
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

      <ProgramDialog
        open={dialogOpen}
        onClose={handleDialogClose}
        program={selectedProgram}
      />

      <ActivityCarouselDialog
        open={carouselOpen}
        onClose={() => setCarouselOpen(false)}
        activityId={carouselActivity?.id || null}
        activityTitle={carouselActivity?.title || ""}
      />

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>هل انت متأكد</AlertDialogTitle>
            <AlertDialogDescription>
              هذا سيحذف برنامجك السنوية بشكل نهائي. هل تريد المتابعة؟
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
