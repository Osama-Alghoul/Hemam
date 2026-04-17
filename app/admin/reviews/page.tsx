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
import { Badge } from "@/components/ui/badge";
import {
  getReviews,
  approveReview,
  rejectReview,
  deleteReview,
} from "@/lib/admin-api";
import { ReviewAdmin } from "@/types/reviews-admin";
import { Check, X, Trash2, Star, MessageSquare } from "lucide-react";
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

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<ReviewAdmin[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedReview, setSelectedReview] = useState<ReviewAdmin | null>(
    null,
  );
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [actionLoading, setActionLoading] = useState<number | null>(null);

  useEffect(() => {
    loadReviews();
  }, []);

  const loadReviews = async () => {
    try {
      setLoading(true);
      const data = await getReviews();
      setReviews(data.data);
    } catch (error) {
      console.error("Load reviews error:", error);
      toast.error("فشل في تحميل التقييمات");
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id: number) => {
    setActionLoading(id);
    try {
      await approveReview(id);
      toast.success("تم قبول التقييم بنجاح");
      loadReviews();
    } catch (error) {
      toast.error("حدث خطأ أثناء قبول التقييم");
    } finally {
      setActionLoading(null);
    }
  };

  const handleReject = async (id: number) => {
    setActionLoading(id);
    try {
      await rejectReview(id);
      toast.success("تم إخفاء التقييم");
      loadReviews();
    } catch (error) {
      toast.error("حدث خطأ أثناء إخفاء التقييم");
    } finally {
      setActionLoading(null);
    }
  };

  const handleDelete = async () => {
    if (!selectedReview) return;
    try {
      await deleteReview(selectedReview.id);
      toast.success("تم حذف التقييم");
      setDeleteDialogOpen(false);
      setSelectedReview(null);
      loadReviews();
    } catch (error) {
      toast.error("حدث خطأ أثناء حذف التقييم");
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">إدارة التقييمات</h1>
          <p className="text-muted-foreground mt-1">
            عرض وإدارة تقييمات العملاء والطلاب
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>جميع التقييمات</CardTitle>
          <CardDescription>
            يمكنك قبول التقييمات لتظهر على الموقع أو إخفاؤها
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-8 text-muted-foreground">
              جار التحميل...
            </div>
          ) : reviews.length === 0 ? (
            <div className="text-center py-12">
              <MessageSquare className="w-12 h-12 mx-auto text-muted-foreground mb-4 opacity-20" />
              <p className="text-muted-foreground">لا يوجد أي تقييمات حالياً</p>
            </div>
          ) : (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-center">الاسم</TableHead>
                    <TableHead className="text-center">البرنامج</TableHead>
                    <TableHead className="text-center">التقييم</TableHead>
                    <TableHead className="text-center min-w-[200px]">
                      التعليق
                    </TableHead>
                    <TableHead className="text-center">الحالة</TableHead>
                    <TableHead className="text-center">التاريخ</TableHead>
                    <TableHead className="text-center">الإجراءات</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {reviews.map((review) => (
                    <TableRow key={review.id}>
                      <TableCell className="font-medium text-center">
                        {review.person_name}
                      </TableCell>
                      <TableCell className="text-center">
                        {review.activity.title?.ar || review.activity.id}
                      </TableCell>
                      <TableCell className="text-center">
                        <div className="flex justify-center items-center gap-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span>{review.rating}</span>
                        </div>
                      </TableCell>
                      <TableCell className="max-w-xs text-center">
                        {review.comment || "-"}
                      </TableCell>
                      <TableCell className="text-center">
                        {review.is_published ? (
                          <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-green-200">
                            منشور
                          </Badge>
                        ) : (
                          <Badge variant="secondary" className="opacity-70">
                            مخفي
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-center text-sm text-muted-foreground">
                        {review.created_at}
                      </TableCell>
                      <TableCell className="text-center">
                        <div className="flex items-center justify-center gap-2">
                          {review.is_published ? (
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-orange-600 hover:text-orange-700 hover:bg-orange-50"
                              onClick={() => handleReject(review.id)}
                              disabled={actionLoading === review.id}
                              title="إخفاء من الموقع"
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          ) : (
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-green-600 hover:text-green-700 hover:bg-green-50"
                              onClick={() => handleApprove(review.id)}
                              disabled={actionLoading === review.id}
                              title="نشر على الموقع"
                            >
                              <Check className="h-4 w-4" />
                            </Button>
                          )}
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-destructive hover:text-destructive/90 hover:bg-destructive/10"
                            onClick={() => {
                              setSelectedReview(review);
                              setDeleteDialogOpen(true);
                            }}
                            title="حذف نهائياً"
                          >
                            <Trash2 className="h-4 w-4" />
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

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent dir="rtl">
          <AlertDialogHeader>
            <AlertDialogTitle>هل أنت متأكد من حذف التقييم؟</AlertDialogTitle>
            <AlertDialogDescription>
              هذا الإجراء لا يمكن التراجع عنه. سيتم حذف تقييم "
              {selectedReview?.person_name}" بشكل نهائي.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="flex-row-reverse justify-start gap-2">
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-white hover:bg-destructive/90"
            >
              حذف
            </AlertDialogAction>
            <AlertDialogCancel>إلغاء</AlertDialogCancel>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
