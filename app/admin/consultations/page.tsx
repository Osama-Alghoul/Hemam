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
  getConsultations,
  updateConsultationStatus,
  deleteConsultation,
} from "@/lib/admin-api";
import { MessageSquare, Trash2, Eye } from "lucide-react";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Consultation } from "@/types/consulations-admin";
import toast from "react-hot-toast";

export default function ConsultationsPage() {
  const [consultations, setConsultations] = useState<Consultation[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [detailDialogOpen, setDetailDialogOpen] = useState(false);
  const [statusDialogOpen, setStatusDialogOpen] = useState(false);
  const [selectedConsultation, setSelectedConsultation] =
    useState<Consultation | null>(null);
  const [filter, setFilter] = useState<
    "all" | "pending" | "in_progress" | "completed"
  >("all");
  const [adminNotes, setAdminNotes] = useState("");

  useEffect(() => {
    loadConsultations();
  }, [filter]);

  const loadConsultations = async () => {
    try {
      const data = await getConsultations(
        filter === "all" ? undefined : filter,
      );
      setConsultations(data.data || data);
    } catch (error) {
      toast.error("حدث خطأ غير متوقع.");
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (
    id: number,
    status: string,
    notes?: string,
  ) => {
    try {
      await updateConsultationStatus(id, status, notes);
      await loadConsultations();
      setStatusDialogOpen(false);
      setAdminNotes("");
    } catch (error) {
      toast.error("حدث خطأ غير متوقع.");
    }
  };

  const handleDelete = async () => {
    if (!selectedConsultation) return;
    try {
      await deleteConsultation(selectedConsultation.id);
      await loadConsultations();
      setDeleteDialogOpen(false);
      setSelectedConsultation(null);
    } catch (error) {
      toast.error("حدث خطأ غير متوقع.");
    }
  };

  const getStatusColor = (
    status: string,
  ): "default" | "secondary" | "destructive" | "outline" => {
    switch (status) {
      case "pending":
        return "secondary";
      case "in_progress":
        return "default";
      case "completed":
        return "outline";
      default:
        return "outline";
    }
  };

  const filteredConsultations =
    filter === "all"
      ? consultations
      : consultations.filter((c) => c.status === filter);

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">الاستشارات</h1>
        </div>
      </div>

      <Tabs
        value={filter}
        onValueChange={(v) => setFilter(v as any)}
        className="space-y-4"
      >
        <TabsList>
          <TabsTrigger value="all">الكل</TabsTrigger>
          <TabsTrigger value="pending">المعلقة</TabsTrigger>
          <TabsTrigger value="in_progress">جار العمل عليها</TabsTrigger>
          <TabsTrigger value="completed">انجزت</TabsTrigger>
        </TabsList>

        <TabsContent value={filter} className="space-y-4">
          {loading ? (
            <Card>
              <CardContent className="pt-6">
                <div className="text-center py-8 text-muted-foreground">
                  جار التحميل...
                </div>
              </CardContent>
            </Card>
          ) : filteredConsultations.length === 0 ? (
            <Card>
              <CardContent className="pt-6">
                <div className="text-center py-12">
                  <MessageSquare className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">
                    لا يوجد استشارات في هذا القسم
                  </p>
                </div>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {filteredConsultations.map((consultation) => (
                <Card
                  key={consultation.id}
                  className="hover:border-primary/50 transition-colors"
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <CardTitle className="text-lg">
                            {consultation.name}
                          </CardTitle>
                          <Badge variant={getStatusColor(consultation.status)}>
                            {consultation.status === "pending"
                              ? "معلقة"
                              : consultation.status === "in_progress"
                                ? "جار العمل عليها"
                                : "انجزت"}
                          </Badge>
                        </div>
                        <CardDescription className="mt-1">
                          <div className="grid grid-cols-2 gap-2 text-sm">
                            {consultation.whatsapp && (
                              <span>{consultation.whatsapp}</span>
                            )}
                          </div>
                        </CardDescription>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setSelectedConsultation(consultation);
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
                            setSelectedConsultation(consultation);
                            setDeleteDialogOpen(true);
                          }}
                        >
                          <Trash2 className="w-4 h-4 text-destructive" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {consultation.consultation_type && (
                        <div className="text-sm">
                          <span className="text-muted-foreground">
                            الموضوع:
                          </span>{" "}
                          <span className="font-medium">
                            {consultation.consultation_type}
                          </span>
                        </div>
                      )}
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {consultation.consultation_details}
                      </p>
                      <div className="flex items-center justify-between pt-2">
                        <p className="text-xs text-muted-foreground">
                          {new Date(consultation.created_at).toLocaleDateString(
                            "en-US",
                            {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            },
                          )}
                        </p>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setSelectedConsultation(consultation);
                            setStatusDialogOpen(true);
                          }}
                        >
                          حدث الحالة
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Detail Dialog */}
      <Dialog open={detailDialogOpen} onOpenChange={setDetailDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>تفاصيل الاستشارة</DialogTitle>
            <DialogDescription>
              طلب استشارة من {selectedConsultation?.name}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <InfoLabel>الاسم</InfoLabel>
                <p className="text-sm mt-1">{selectedConsultation?.name}</p>
              </div>
            </div>
            {selectedConsultation?.whatsapp && (
              <div>
                <InfoLabel>الجوال</InfoLabel>
                <p className="text-sm mt-1">{selectedConsultation?.whatsapp}</p>
              </div>
            )}
            {selectedConsultation?.consultation_type && (
              <div>
                <InfoLabel>الموضوع</InfoLabel>
                <p className="text-sm mt-1">
                  {selectedConsultation?.consultation_type}
                </p>
              </div>
            )}
            <div>
              <InfoLabel>التفاصيل</InfoLabel>
              <div className="mt-2 p-4 bg-muted rounded-lg">
                <p className="text-sm whitespace-pre-wrap">
                  {selectedConsultation?.consultation_details}
                </p>
              </div>
            </div>
            {selectedConsultation?.admin_notes && (
              <div>
                <InfoLabel>ملاحظات الأدمن</InfoLabel>
                <div className="mt-2 p-4 bg-primary/5 border border-primary/20 rounded-lg">
                  <p className="text-sm whitespace-pre-wrap">
                    {selectedConsultation.admin_notes}
                  </p>
                </div>
              </div>
            )}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <InfoLabel>الحالة</InfoLabel>
                <p className="text-sm mt-1">
                  <Badge
                    variant={getStatusColor(selectedConsultation?.status || "")}
                  >
                    {selectedConsultation?.status}
                  </Badge>
                </p>
              </div>
              <div>
                <InfoLabel>التاريخ</InfoLabel>
                <p className="text-sm mt-1">
                  {selectedConsultation?.created_at &&
                    new Date(
                      selectedConsultation.created_at,
                    ).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                </p>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Status Update Dialog */}
      <Dialog open={statusDialogOpen} onOpenChange={setStatusDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>حدث حالة الاستشارة</DialogTitle>
            <DialogDescription>
              حدث حالة الاستشارة واضف ملاحظاتك
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>الحالة</Label>
              <Select
                value={selectedConsultation?.status || ""}
                onValueChange={(value) => {
                  if (selectedConsultation) {
                    setSelectedConsultation({
                      ...selectedConsultation,
                      status: value,
                    });
                  }
                }}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pending">معلقة</SelectItem>
                  <SelectItem value="in_progress">جار العمل عليها</SelectItem>
                  <SelectItem value="completed">انجزت</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>ملاحظات الادمن</Label>
              <Textarea
                value={adminNotes}
                onChange={(e) => setAdminNotes(e.target.value)}
                placeholder="..."
                rows={4}
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setStatusDialogOpen(false)}
            >
              الغاء
            </Button>
            <Button
              onClick={() => {
                if (selectedConsultation) {
                  handleStatusUpdate(
                    selectedConsultation.id,
                    selectedConsultation.status,
                    adminNotes,
                  );
                }
              }}
            >
              تحديث
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>هل انت متأكد؟</AlertDialogTitle>
            <AlertDialogDescription>
              سيقوم هذا بحضف الاستشارة بالكامل هل ترغب في المتابعة؟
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

function InfoLabel({ children }: { children: React.ReactNode }) {
  return (
    <label className="text-sm font-medium text-muted-foreground">
      {children}
    </label>
  );
}
