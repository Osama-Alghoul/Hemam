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
import { getStatistics, updateStatistics } from "@/lib/admin-api";
import {
  BarChart3,
  Save,
  Users,
  Building2,
  GraduationCap,
  MessageSquare,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import toast from "react-hot-toast";

export default function StatisticsPage() {
  const [formData, setFormData] = useState({
    beneficiaries_count: 0,
    institutions_count: 0,
    trainings_count: 0,
    consultations_count: 0,
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadStatistics();
  }, []);

  const loadStatistics = async () => {
    try {
      const data = await getStatistics();
      const stats = data.data || data;
      setFormData({
        beneficiaries_count: stats.beneficiaries_count || 0,
        institutions_count: stats.institutions_count || 0,
        trainings_count: stats.trainings_count || 0,
        consultations_count: stats.consultations_count || 0,
      });
    } catch (error) {
      toast.error("حدث خطأ أثناء جلب الاحصاءات");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateStatistics(formData);
      toast.success("تم تحديث الاحصاءات بنجاح");
    } catch (error) {
      toast.error("حدث خطأ أثناء تحديث الاحصاءات");
    } finally {
      setSaving(false);
    }
  };

  const stats = [
    {
      name: "المستفيدين",
      value: formData.beneficiaries_count,
      icon: Users,
      color: "text-blue-600",
    },
    {
      name: "تطوير مؤسسات وفرق",
      value: formData.institutions_count,
      icon: Building2,
      color: "text-purple-600",
    },
    {
      name: "تدريب وتأهيل",
      value: formData.trainings_count,
      icon: GraduationCap,
      color: "text-green-600",
    },
    {
      name: "الاستشارات",
      value: formData.consultations_count,
      icon: MessageSquare,
      color: "text-orange-600",
    },
  ];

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
            <div className="text-center py-8 text-muted-foreground">
              جار التحميل...
            </div>
          </CardContent>
        </Card>
      ) : (
        <>
          {/* Preview Cards */}
          <div>
            <h2 className="text-lg font-semibold mb-4">الاحصاءات الحالية</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {stats.map((stat) => (
                <Card
                  key={stat.name}
                  className="bg-primary/5 border-primary/20"
                >
                  <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                    <CardTitle className="text-sm font-medium">
                      {stat.name}
                    </CardTitle>
                    <stat.icon className={`w-5 h-5 ${stat.color}`} />
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-primary">
                      {stat.value.toLocaleString()}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Update Form */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5" />
                تحديث الاحصاءات
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="beneficiaries_count">عدد المستفيدين</Label>
                    <Input
                      id="beneficiaries_count"
                      type="number"
                      value={formData.beneficiaries_count}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          beneficiaries_count: Number.parseInt(e.target.value),
                        })
                      }
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="institutions_count">
                      تطوير مؤسسات وفرق
                    </Label>
                    <Input
                      id="institutions_count"
                      type="number"
                      value={formData.institutions_count}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          institutions_count: Number.parseInt(e.target.value),
                        })
                      }
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="trainings_count">تدريب وتأهيل</Label>
                    <Input
                      id="trainings_count"
                      type="number"
                      value={formData.trainings_count}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          trainings_count: Number.parseInt(e.target.value),
                        })
                      }
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="consultations_count">عدد الاستشارات</Label>
                    <Input
                      id="consultations_count"
                      type="number"
                      value={formData.consultations_count}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          consultations_count: Number.parseInt(e.target.value),
                        })
                      }
                      required
                    />
                  </div>
                </div>
                <Button
                  type="submit"
                  disabled={saving}
                  className="w-full md:w-auto"
                >
                  <Save className="w-4 h-4 mr-2" />
                  {saving ? "جار الحف..." : "حفظ البيانات"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
