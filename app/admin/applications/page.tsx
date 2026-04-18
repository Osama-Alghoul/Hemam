"use client";

import type React from "react";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  getApplications,
  updateApplicationStatus,
  deleteApplication,
} from "@/lib/admin-api";
import { FileText, Trash2, Eye, Facebook, Instagram } from "lucide-react";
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
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { AdminApplicationsProps } from "@/types/applications-admin";
import { string } from "zod";
import toast from "react-hot-toast";

export default function ApplicationsPage() {
  const [applications, setApplications] = useState<AdminApplicationsProps[]>(
    [],
  );
  const [loading, setLoading] = useState(true);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [detailDialogOpen, setDetailDialogOpen] = useState(false);
  const [selectedApp, setSelectedApp] = useState<AdminApplicationsProps>({
    id: 0,
    full_name: "",
    age: 0,
    phone: "",
    email: "",
    residence: "",
    gender: "",
    qualification: "",
    qualification_other: null,
    specialization: "",
    experience_years: 0,
    program_name: "",
    social_links: {
      facebook: "",
      instagram: "",
    },
    has_previous_courses: false,
    courses_description: "",
    course_outcomes: "",
    about_me: "",
    training_fields: ["", ""],
    training_field_other: null,
    status: "",
    admin_notes: null,
    created_at: "",
    updated_at: "",
  });

  useEffect(() => {
    loadApplications();
  }, []);

  const loadApplications = async () => {
    try {
      const data = await getApplications();
      setApplications(data.data || data);
    } catch (error) {
      toast.error("حدث خطأ غير متوقع.");
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id: number, status: string) => {
    try {
      await updateApplicationStatus(id, status);
      await loadApplications();
    } catch (error) {
      toast.error("حدث خطأ غير متوقع.");
    }
  };

  const handleDelete = async () => {
    if (!selectedApp) return;
    try {
      await deleteApplication(selectedApp.id);
      await loadApplications();
      setDeleteDialogOpen(false);
      setSelectedApp({
        id: 0,
        full_name: "",
        age: 0,
        phone: "",
        email: "",
        residence: "",
        gender: "",
        qualification: "",
        qualification_other: null,
        specialization: "",
        experience_years: 0,
        program_name: "",
        social_links: {
          facebook: "",
          instagram: "",
        },
        has_previous_courses: false,
        courses_description: "",
        course_outcomes: "",
        about_me: "",
        training_fields: ["", ""],
        training_field_other: null,
        status: "",
        admin_notes: null,
        created_at: "",
        updated_at: "",
      });
    } catch (error) {
      toast.error("حدث خطأ غير متوقع.");
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "secondary";
      case "approved":
        return "default";
      case "rejected":
        return "destructive";
      default:
        return "outline";
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            طلبات انضمام المدربين
          </h1>
          <p className="text-muted-foreground mt-1">
            اعرض طلبات انضمام المدربين
          </p>
        </div>
      </div>

      {loading ? (
        <Card>
          <CardContent className="pt-6">
            <div className="text-center py-8 text-muted-foreground">
              جار التحميل...
            </div>
          </CardContent>
        </Card>
      ) : applications.length === 0 ? (
        <Card>
          <CardContent className="pt-6">
            <div className="text-center py-12">
              <FileText className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">لا يوجد طلبات بعد</p>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {applications.map((app) => (
            <Card
              key={app.id}
              className="hover:border-primary/50 transition-colors"
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4 flex-1">
                    <Avatar className="w-12 h-12">
                      <AvatarFallback>
                        {app.full_name
                          ?.split(" ")
                          .map((n: string) => n[0])
                          .join("")
                          .toUpperCase() || "AP"}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <CardTitle className="text-lg">
                          {app.full_name}
                        </CardTitle>
                        <Badge variant={getStatusColor(app.status)}>
                          {app.status === "pending"
                            ? "معلق"
                            : app.status === "approved"
                              ? "مقبول"
                              : "مرفوض"}
                        </Badge>
                      </div>
                      <CardDescription className="mt-1">
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <span>{app.email}</span>
                          {app.phone && <span>{app.phone}</span>}
                        </div>
                      </CardDescription>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setSelectedApp(app);
                        setDetailDialogOpen(true);
                      }}
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      عرض
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => {
                        setSelectedApp(app);
                        setDeleteDialogOpen(true);
                      }}
                    >
                      <Trash2 className="w-4 h-4 text-destructive" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">التخصص:</span>{" "}
                    <span className="font-medium">{app.specialization}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">الخبرة:</span>{" "}
                    <span className="font-medium">
                      {app.experience_years} سنوات
                    </span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">
                      تاريخ التسجيل:
                    </span>{" "}
                    <span className="font-medium">
                      {new Date(app.created_at).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">الحالة:</span>
                  <Select
                    value={app.status}
                    onValueChange={(value) => handleStatusChange(app.id, value)}
                  >
                    <SelectTrigger className="w-[180px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">معلق</SelectItem>
                      <SelectItem value="approved">مقبول</SelectItem>
                      <SelectItem value="rejected">مرفوض</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Detail Dialog */}
      <Dialog open={detailDialogOpen} onOpenChange={setDetailDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>تفاصيل الطلب</DialogTitle>
            <DialogDescription>
              طلب انضمام كمدرب من {selectedApp?.full_name}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>الاسم</Label>
                <p className="text-sm mt-1">{selectedApp?.full_name}</p>
              </div>
              <div>
                <Label>الايميل</Label>
                <p className="text-sm mt-1">{selectedApp?.email}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {selectedApp?.phone && (
                <div>
                  <Label>الجوال</Label>
                  <p className="text-sm mt-1">{selectedApp?.phone}</p>
                </div>
              )}
              {selectedApp?.specialization && (
                <div>
                  <Label>التخصص</Label>
                  <p className="text-sm mt-1">{selectedApp?.specialization}</p>
                </div>
              )}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>الاقامة</Label>
                <p className="text-sm mt-1">{selectedApp?.residence}</p>
              </div>
              <div>
                <Label>الجنس</Label>
                <p className="text-sm mt-1">{selectedApp?.gender}</p>
              </div>
            </div>
            <div>
              <Label>سنين الخبرة</Label>
              <p className="text-sm mt-1">{selectedApp?.experience_years}</p>
            </div>
            {selectedApp?.qualification && (
              <div>
                <Label>المؤهلات</Label>
                <div className="mt-2 p-4 bg-muted rounded-lg">
                  <p className="text-sm whitespace-pre-wrap">
                    {selectedApp?.qualification}
                  </p>
                </div>
              </div>
            )}
            {selectedApp?.qualification_other && (
              <div>
                <Label>مؤهلات اخرى</Label>
                <div className="mt-2 p-4 bg-muted rounded-lg">
                  <p className="text-sm whitespace-pre-wrap">
                    {selectedApp.qualification_other}
                  </p>
                </div>
              </div>
            )}
            {selectedApp?.experience_years && (
              <div>
                <Label>سنين الخبرة كمدرب</Label>
                <div className="mt-2 p-4 bg-muted rounded-lg">
                  <p className="text-sm whitespace-pre-wrap">
                    {selectedApp.experience_years}
                  </p>
                </div>
              </div>
            )}
            {selectedApp?.program_name && (
              <div>
                <Label>البرنامج الذي سيدرب فيه</Label>
                <div className="mt-2 p-4 bg-muted rounded-lg">
                  <p className="text-sm whitespace-pre-wrap">
                    {selectedApp.program_name}
                  </p>
                </div>
              </div>
            )}
            <div>
              <Label>مواقع التواصل</Label>
              <div className="mt-2 p-4 bg-muted rounded-lg">
                <div className="flex items-center gap-2">
                  <Facebook />
                  {selectedApp.social_links.facebook}
                </div>
                <div className="flex items-center gap-2">
                  <Instagram />
                  {selectedApp.social_links.instagram}
                </div>
              </div>
            </div>
            {selectedApp.has_previous_courses && (
              <div>
                <Label>تدريبات سابقة قام بها</Label>
                <div className="mt-2 p-4 bg-muted rounded-lg">
                  <div className="text-sm whitespace-pre-wrap">
                    {selectedApp.courses_description}
                  </div>
                  <div className="text-sm whitespace-pre-wrap">
                    {selectedApp.course_outcomes}
                  </div>
                </div>
              </div>
            )}
            <div>
              <Label>مجالات التدريب</Label>
              <div className="mt-2 p-4 bg-muted rounded-lg">
                <p className="text-sm whitespace-pre-wrap">
                  {selectedApp.training_fields.join(", ")}
                </p>
                {selectedApp.training_field_other && (
                  <p className="text-sm whitespace-pre-wrap">
                    {selectedApp.training_field_other}
                  </p>
                )}
              </div>
            </div>
            {selectedApp?.about_me && (
              <div>
                <Label>رسالة</Label>
                <div className="mt-2 p-4 bg-muted rounded-lg">
                  <p className="text-sm whitespace-pre-wrap">
                    {selectedApp.about_me}
                  </p>
                </div>
              </div>
            )}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>الحالة</Label>
                <p className="text-sm mt-1">
                  <Badge variant={getStatusColor(selectedApp?.status)}>
                    {selectedApp?.status === "pending"
                      ? "معلق"
                      : selectedApp.status === "approved"
                        ? "مقبول"
                        : "مرفوض"}
                  </Badge>
                </p>
              </div>
              <div>
                <Label>تاريخ الطلب</Label>
                <p className="text-sm mt-1">
                  {selectedApp?.created_at &&
                    new Date(selectedApp.created_at).toLocaleDateString(
                      "en-US",
                      {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      },
                    )}
                </p>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Select
              value={selectedApp?.status}
              onValueChange={(value) => {
                handleStatusChange(selectedApp.id, value);
                setDetailDialogOpen(false);
              }}
            >
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Change status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pending">معلق</SelectItem>
                <SelectItem value="approved">مقبول</SelectItem>
                <SelectItem value="rejected">مرفوض</SelectItem>
              </SelectContent>
            </Select>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>هل انت متأكد؟</AlertDialogTitle>
            <AlertDialogDescription>
              سيتم حذف هذا الطلب من قاعدة البيانات. هل تريد المتابعة؟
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

function Label({ children }: { children: React.ReactNode }) {
  return (
    <label className="text-sm font-medium text-muted-foreground">
      {children}
    </label>
  );
}
