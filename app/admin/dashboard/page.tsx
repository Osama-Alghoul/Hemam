"use client";

import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getDashboard } from "@/lib/admin-api";
import {
  Calendar,
  FolderKanban,
  Tent,
  Users,
  Mail,
  FileText,
  MessageSquare,
  TrendingUp,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

interface DashboardStats {
  annual_programs: number;
  projects: number;
  camps: number;
  trainers: number;
  pending_contacts: number;
  pending_applications: number;
  pending_consultations: number;
}

interface Statistics {
  beneficiaries_count?: number;
  institutions_count?: number;
  trainings_count?: number;
  consultations_count?: number;
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [statistics, setStatistics] = useState<Statistics | null>(null);
  const [recentContacts, setRecentContacts] = useState<any[]>([]);
  const [recentApplications, setRecentApplications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const data = await getDashboard();
      setStats(data.stats);
      setStatistics(data.statistics);
      setRecentContacts(data.recent_contacts || []);
      setRecentApplications(data.recent_applications || []);
    } catch (error) {
      console.log("Dashboard load error:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-muted rounded w-48" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-32 bg-muted rounded-xl" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  const resourceStats = [
    {
      name: "البرامج السنوية",
      value: stats?.annual_programs || 0,
      icon: Calendar,
      color: "text-blue-600",
    },
    {
      name: "المشاريع",
      value: stats?.projects || 0,
      icon: FolderKanban,
      color: "text-purple-600",
    },
    {
      name: "المخيمات",
      value: stats?.camps || 0,
      icon: Tent,
      color: "text-green-600",
    },
    {
      name: "المدربون",
      value: stats?.trainers || 0,
      icon: Users,
      color: "text-orange-600",
    },
  ];

  const pendingStats = [
    {
      name: "التواصلات المعلقة",
      value: stats?.pending_contacts || 0,
      icon: Mail,
      href: "/admin/contacts",
    },
    {
      name: "طلبات الانضمام المعلقة",
      value: stats?.pending_applications || 0,
      icon: FileText,
      href: "/admin/applications",
    },
    {
      name: "طلبات الاستشارات المعلقة",
      value: stats?.pending_consultations || 0,
      icon: MessageSquare,
      href: "/admin/consultations",
    },
  ];

  const platformStats = [
    {
      name: "مستفيد ومستفيدة",
      value: statistics?.beneficiaries_count || 0,
      icon: Users,
    },
    {
      name: "تطوير مؤسسات وفرق",
      value: statistics?.institutions_count || 0,
      icon: FolderKanban,
    },
    {
      name: "تدريب وتأهيل للشباب",
      value: statistics?.trainings_count || 0,
      icon: TrendingUp,
    },
    {
      name: "استشارات تربوية",
      value: statistics?.consultations_count || 0,
      icon: MessageSquare,
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">لوحة التحكم</h1>
        <p className="text-muted-foreground mt-1">
          نظرة عامة على نظام إدارة المنصة الخاص بك
        </p>
      </div>

      {/* Resource Stats */}
      <div>
        <h2 className="text-lg font-semibold mb-4">المحتوى</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {resourceStats.map((stat) => (
            <Card key={stat.name}>
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.name}
                </CardTitle>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{stat.value}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Pending Items */}
      <div>
        <h2 className="text-lg font-semibold mb-4">الطلبات المعلقة</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {pendingStats.map((stat) => (
            <Card
              key={stat.name}
              className="hover:border-primary/50 transition-colors cursor-pointer"
            >
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-sm font-medium">
                  {stat.name}
                </CardTitle>
                <stat.icon className="w-5 h-5 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline gap-2">
                  <div className="text-3xl font-bold">{stat.value}</div>
                  {stat.value > 0 && (
                    <Badge
                      variant="secondary"
                      className="bg-accent/20 text-accent-foreground"
                    >
                      تحتاج المساعدة
                    </Badge>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Platform Statistics */}
      <Link href={"/admin/statistics"}>
        <div>
          <h2 className="text-lg font-semibold mb-4">احصاءات المنصة</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {platformStats.map((stat) => (
              <Card key={stat.name} className="bg-primary/5 border-primary/20">
                <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                  <CardTitle className="text-sm font-medium">
                    {stat.name}
                  </CardTitle>
                  <stat.icon className="w-5 h-5 text-primary" />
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
      </Link>

      {/* Recent Activity */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Link href="/admin/contacts">
          <Card>
            <CardHeader>
              <CardTitle>التواصلات الأخيرة</CardTitle>
              <CardDescription>الرسائل الاخيرة من المستخدمين</CardDescription>
            </CardHeader>
            <CardContent>
              {recentContacts.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-8">
                  لا يوجد تواصلات سابقة
                </p>
              ) : (
                <div className="space-y-4">
                  {recentContacts.slice(0, 5).map((contact: any) => (
                    <div
                      key={contact.id}
                      className="flex items-start gap-3 p-3 rounded-lg bg-muted/50"
                    >
                      <Mail className="w-4 h-4 text-muted-foreground mt-1" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">
                          {contact.name}
                        </p>
                        <p className="text-xs text-muted-foreground truncate">
                          {contact.email}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                          {contact.message}
                        </p>
                      </div>
                      {contact.status === "unread" && (
                        <Badge variant="secondary" className="shrink-0">
                          جديد
                        </Badge>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </Link>

        <Link href="/admin/applications">
          <Card>
            <CardHeader>
              <CardTitle>طلبات الانضمام</CardTitle>
              <CardDescription>طلبات الانضمام الاخيرة</CardDescription>
            </CardHeader>
            <CardContent>
              {recentApplications.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-8">
                  لا يوجد طلبات للانضمام
                </p>
              ) : (
                <div className="space-y-4">
                  {recentApplications.slice(0, 5).map((app: any) => (
                    <div
                      key={app.id}
                      className="flex items-start gap-3 p-3 rounded-lg bg-muted/50"
                    >
                      <FileText className="w-4 h-4 text-muted-foreground mt-1" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">
                          {app.name}
                        </p>
                        <p className="text-xs text-muted-foreground truncate">
                          {app.email}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {app.specialty || app.field}
                        </p>
                      </div>
                      <Badge
                        variant={
                          app.status === "pending" ? "secondary" : "outline"
                        }
                        className="shrink-0"
                      >
                        {app.status === "pending" ? "معلق" : "تم الموافقة"}
                      </Badge>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </Link>
      </div>
    </div>
  );
}
