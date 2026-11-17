"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getAcademyDashboardUrl } from "@/app/admin/actions";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  LayoutDashboard,
  Calendar,
  FolderKanban,
  Users,
  Mail,
  FileText,
  FileCheck,
  MessageSquare,
  BarChart3,
  Star,
  BookOpen,
  LogOut,
  MapPin,
  Newspaper,
  Film,
  Handshake,
  Info,
  GraduationCap,
} from "lucide-react";

const navigation = [
  { name: "لوحة التحكم", href: "/admin/dashboard", icon: LayoutDashboard },
  { name: "البرامج", href: "/admin/programs", icon: Calendar },
  {
    name: "طلبات البرامج",
    href: "/admin/programs-applications",
    icon: FileCheck,
  },
  { name: "المشاريع", href: "/admin/projects", icon: FolderKanban },
  { name: "المدربون", href: "/admin/trainers", icon: Users },
  { name: "التواصلات", href: "/admin/contacts", icon: Mail },
  { name: "طلبات الانضمام", href: "/admin/applications", icon: FileText },
  { name: "الاستشارات", href: "/admin/consultations", icon: MessageSquare },
  { name: "التقييمات", href: "/admin/reviews", icon: Star },
  { name: "الخواطر", href: "/admin/khawatier", icon: BookOpen },
  { name: "الخريطة", href: "/admin/map", icon: MapPin },
  { name: "الأخبار", href: "/admin/news", icon: Newspaper },
  { name: "شركاء النجاح", href: "/admin/partners", icon: Handshake },
  { name: "من نحن", href: "/admin/about", icon: Info },
  { name: "الفيديو التعريفي", href: "/admin/video", icon: Film },
  { name: "الاحصاءات", href: "/admin/statistics", icon: BarChart3 },
];



export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  // Cross-site login: a link to the academy for accounts signed into it too.
  const [academyUrl, setAcademyUrl] = useState<string | null>(null);
  useEffect(() => {
    getAcademyDashboardUrl()
      .then(setAcademyUrl)
      .catch(() => setAcademyUrl(null));
  }, []);

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/logout", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("admin_token")}`,
        },
      });
    } catch (err) {
      console.log("Logout error:", err);
    }
    localStorage.removeItem("admin_token");
    router.push("/admin/login");
    // Drop the editor the root layout mounted for the admin session.
    router.refresh();
  };

  return (
    <div className="flex flex-col h-full bg-card border-r border-border overflow-y-auto" style={{"scrollbarWidth" : "none"}}>
      <div className="p-6">
        <h1 className="text-2xl font-bold text-primary">لوحة التحكم</h1>
        <p className="text-sm text-muted-foreground mt-1">نظام الادارة</p>
      </div>

      <nav className="flex-1 px-3 space-y-1">
        {navigation.map((item) => {
          const isActive =
            pathname === item.href || pathname?.startsWith(item.href + "/");
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
              )}
            >
              <item.icon className="w-5 h-5 shrink-0" />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-border space-y-1">
        {academyUrl ? (
          <a
            href={academyUrl}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-primary hover:bg-accent transition-colors"
          >
            <GraduationCap className="w-5 h-5 shrink-0" />
            لوحة الأكاديمية
          </a>
        ) : null}
        <Button
          variant="ghost"
          className="w-full justify-start gap-3 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
          onClick={handleLogout}
        >
          <LogOut className="w-5 h-5" />
          تسجيل الخروج
        </Button>
      </div>
    </div>
  );
}
