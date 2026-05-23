"use client";

import type React from "react";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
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
import { getStatistics, deleteStatistic } from "@/lib/admin-api";
import {
  BarChart3,
  Users,
  Building2,
  GraduationCap,
  MessageSquare,
  Briefcase,
  Heart,
  Calendar,
  Lightbulb,
  Target,
  Award,
  BookOpen,
  Plus,
  Pencil,
  Trash2,
  Loader2,
  Handshake,
  Trophy,
  CircleAlert,
} from "lucide-react";
import toast from "react-hot-toast";
import {
  StatisticsDialog,
  type StatisticItem,
} from "@/components/admin/statistics-dialog";

const PLACEHOLDER_STATISTICS: StatisticItem[] = [
  {
    title: "عدد المستفيدين",
    count: "5000",
    icon_name: "Users",
  },
  {
    title: "المشاريع المنفذة",
    count: "50",
    icon_name: "Briefcase",
  },
  {
    title: "البرامج التدريبية",
    count: "30",
    icon_name: "BookOpen",
  },
  {
    title: "الشركاء",
    count: "15",
    icon_name: "Handshake",
  },
];

const iconMap: Record<string, React.ElementType> = {
  Users,
  Building2,
  GraduationCap,
  MessageSquare,
  Briefcase,
  Heart,
  Calendar,
  Lightbulb,
  Target,
  Award,
  BookOpen,
  Plus,
  Pencil,
  Trash2,
  Loader2,
  Handshake,
  Trophy,
};

export default function StatisticsPage() {
  const [statisticsItems, setStatisticsItems] = useState<StatisticItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [selectedStatistic, setSelectedStatistic] =
    useState<StatisticItem | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [showPlaceholders, setShowPlaceholders] = useState(false);
  const placeholderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadData();
  }, []);

  // Handle click outside to close placeholders
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (placeholderRef.current && !placeholderRef.current.contains(event.target as Node)) {
        setShowPlaceholders(false);
      }
    };

    if (showPlaceholders) {
      document.addEventListener("mousedown", handleClickOutside);
      return () => {
        document.removeEventListener("mousedown", handleClickOutside);
      };
    }
  }, [showPlaceholders]);

  const loadData = async () => {
    try {
      setLoading(true);
      const data = await getStatistics();

      // Load statistics items
      let items = Array.isArray(data) ? data : [];
      if (data.data && Array.isArray(data.data)) {
        items = data.data;
      }

      // If no items exist, use placeholders

      setStatisticsItems(items);
    } catch (error) {
      toast.error("حدث خطأ أثناء جلب الاحصاءات");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // This form is removed - statistics are managed through the dialog
  };

  const handleEdit = (item: StatisticItem) => {
    setSelectedStatistic(item);
    setDialogOpen(true);
  };

  const handleCreate = () => {
    setSelectedStatistic(null);
    setDialogOpen(true);
  };

  const handleDialogClose = (refresh?: boolean) => {
    setDialogOpen(false);
    setSelectedStatistic(null);
    if (refresh) loadData();
  };

  const handleDelete = async () => {
    if (!deleteId) return;

    try {
      await deleteStatistic(deleteId);
      toast.success("تم حذف الإحصائية بنجاح");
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
          <h1 className="text-3xl font-bold tracking-tight">الاحصاءات</h1>
          <p className="text-muted-foreground mt-1">ارقام المنصة</p>
        </div>
      </div>

      {loading ? (
        <Card>
          <CardContent className="pt-6">
            <div className="flex justify-center py-8">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          </CardContent>
        </Card>
      ) : (
        <>
          {/* Statistics Items List */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between flex-wrap">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5" />
                  إدارة الإحصائيات المعروضة
                </CardTitle>
                <CardDescription>
                  أضف وعدل الإحصائيات المعروضة على الموقع
                </CardDescription>
                <span className="text-sm text-orange-500 flex items-center gap-1">
                  <CircleAlert size={18}/>
                  اذا لم تقم باضافة أي احصائيات سيقوم الموقع بعرض{" "}
                  <div ref={placeholderRef} className="relative inline-block">
                    <Button 
                      variant="link" 
                      className="px-0.5"
                      onClick={() => setShowPlaceholders(!showPlaceholders)}
                    >
                      اربع احصائيات افتراضية
                    </Button>
                    
                    {showPlaceholders && (
                      <div className="absolute text-black top-full left-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg p-3 z-50">
                        <div>
                          {PLACEHOLDER_STATISTICS.map((item) => {
                            const IconComponent = iconMap[item.icon_name];
                            return (
                              <div key={item.title} className="flex justify-between items-center gap-1 w-48">
                                {IconComponent ? (
                                  <IconComponent className="w-5 h-5" />
                                ) : null}
                                <span className="text-xs text-center">{item.title}</span>
                                <span className="text-sm font-bold">{item.count}</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </span>
              </div>
              <Button onClick={handleCreate} className="gap-2" size="sm">
                <Plus className="w-4 h-4" />
                إضافة إحصائية
              </Button>
            </CardHeader>
            <CardContent>
              {statisticsItems.length === 0 ? (
                <div className="text-center py-12 border rounded-lg border-dashed">
                  <BarChart3 className="w-12 h-12 mx-auto text-muted-foreground opacity-20 mb-3" />
                  <p className="text-muted-foreground">
                    لا توجد إحصائيات مضافة
                  </p>
                </div>
              ) : (
                <div className="rounded-md border overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="text-center">العنوان</TableHead>
                        <TableHead className="text-center">العدد</TableHead>
                        <TableHead className="text-center">الأيقونة</TableHead>
                        <TableHead className="text-center w-30">
                          الإجراءات
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {statisticsItems.map((item) => (
                        <TableRow key={item.id || item.title}>
                          <TableCell className="text-center">
                            {item.title}
                          </TableCell>
                          <TableCell className="text-center font-bold">
                            {item.count}
                          </TableCell>
                          <TableCell className="text-center text-sm text-muted-foreground">
                            {(() => {
                              const IconComponent = iconMap[item.icon_name];
                              return IconComponent ? (
                                <IconComponent className="w-5 h-5 mx-auto" />
                              ) : null;
                            })()}
                          </TableCell>
                          <TableCell className="text-center">
                            <div className="flex items-center justify-center gap-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleEdit(item)}
                              >
                                <Pencil className="w-4 h-4" />
                              </Button>
                              <Button
                                variant="destructive"
                                size="sm"
                                disabled={!item.id}
                                title={
                                  item.id
                                    ? ""
                                    : "لا يمكن حذف البيانات الافتراضية"
                                }
                                onClick={() => item.id && setDeleteId(item.id)}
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

          {/* Statistics Dialog */}
          <StatisticsDialog
            open={dialogOpen}
            onClose={handleDialogClose}
            statisticItem={selectedStatistic}
          />

          {/* Delete Confirmation Dialog */}
          <AlertDialog
            open={deleteId !== null}
            onOpenChange={(open) => !open && setDeleteId(null)}
          >
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>تأكيد الحذف</AlertDialogTitle>
                <AlertDialogDescription>
                  هل أنت متأكد من حذف هذه الإحصائية؟ لا يمكن التراجع عن هذا
                  الإجراء.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>إلغاء</AlertDialogCancel>
                <AlertDialogAction
                  onClick={handleDelete}
                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                >
                  حذف
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </>
      )}
    </div>
  );
}
