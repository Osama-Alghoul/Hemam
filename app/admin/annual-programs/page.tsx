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
import { getAnnualPrograms, deleteAnnualProgram } from "@/lib/admin-api";
import { Plus, Edit, Trash2, Calendar } from "lucide-react";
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
import { AnnualProgramDialog } from "@/components/admin/annual-program-dialog";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { AnnualProgramAdmin } from "@/types/annual-admin";

export default function AnnualProgramsPage() {
  const [programs, setPrograms] = useState<AnnualProgramAdmin[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState<any>(null);

  useEffect(() => {
    loadPrograms();
  }, []);

  const loadPrograms = async () => {
    try {
      const data = await getAnnualPrograms();
      setPrograms(data.data);
    } catch (error) {
      console.log("Load programs error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (program: any) => {
    setSelectedProgram(program);
    setDialogOpen(true);
  };

  const handleDelete = async () => {
    if (!selectedProgram) return;
    try {
      await deleteAnnualProgram(selectedProgram.id);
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
                    <TableHead className="text-center">الصورة</TableHead>
                    <TableHead className="text-center">الحالة</TableHead>
                    <TableHead className="text-center">الإجراءات</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {programs.map((program) => (
                    <TableRow key={program.id}>
                      <TableCell className="font-medium">
                        {program.title}
                      </TableCell>
                      <TableCell className="max-w-md truncate">
                        {program.description}
                      </TableCell>
                      <TableCell>
                        <Image
                          src={program.image}
                          alt={program.title}
                          width={100}
                          height={100}
                        />
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={program.isOpen ? "default" : "secondary"}
                        >
                          {program.isOpen ? "نشط" : "غير نشط"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleEdit(program)}
                          >
                            <Edit className="w-4 h-4" />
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

      <AnnualProgramDialog
        open={dialogOpen}
        onClose={handleDialogClose}
        program={selectedProgram}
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
