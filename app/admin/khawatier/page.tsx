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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  getAdminKhawatirCategories,
  getAdminKhawatirPosts,
  deleteKhawatirCategory,
  deleteKhawatirPost,
} from "@/lib/admin-api";
import { KhaterCategoryAdmin, KhaterPostAdmin } from "@/types/khawatir";
import {
  Plus,
  Pencil,
  Trash2,
  LayoutGrid,
  FileText,
  Image as ImageIcon,
  Loader2,
} from "lucide-react";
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
import { KhawatirCategoryDialog } from "@/components/admin/khawatir-category-dialog";
import { KhawatirPostDialog } from "@/components/admin/khawatir-post-dialog";
import { KhawatirImagesDialog } from "@/components/admin/khawatir-images-dialog";

export default function KhawatirAdminPage() {
  const [categories, setCategories] = useState<KhaterCategoryAdmin[]>([]);
  const [posts, setPosts] = useState<KhaterPostAdmin[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("posts");

  // Selection for deletion
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [deleteType, setDeleteType] = useState<"category" | "post" | null>(
    null,
  );

  // Selection for editing
  const [selectedCategory, setSelectedCategory] =
    useState<KhaterCategoryAdmin | null>(null);
  const [selectedPost, setSelectedPost] = useState<KhaterPostAdmin | null>(
    null,
  );

  // Dialog visibility
  const [catDialogOpen, setCatDialogOpen] = useState(false);
  const [postDialogOpen, setPostDialogOpen] = useState(false);
  const [imagesDialogOpen, setImagesDialogOpen] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [catsRes, postsRes] = await Promise.all([
        getAdminKhawatirCategories(),
        getAdminKhawatirPosts(),
      ]);
      setCategories(catsRes.data || catsRes);
      setPosts(postsRes.data || postsRes);
    } catch (error) {
      console.error("Load Khawatir data error:", error);
      toast.error("فشل في تحميل البيانات");
    } finally {
      setLoading(false);
    }
  };

  const handleEditCategory = (category: KhaterCategoryAdmin) => {
    setSelectedCategory(category);
    setCatDialogOpen(true);
  };

  const handleEditPost = (post: KhaterPostAdmin) => {
    setSelectedPost(post);
    setPostDialogOpen(true);
  };

  const handleManageImages = (post: KhaterPostAdmin) => {
    setSelectedPost(post);
    setImagesDialogOpen(true);
  };

  const handleDialogClose = (refresh?: boolean) => {
    setCatDialogOpen(false);
    setPostDialogOpen(false);
    setImagesDialogOpen(false);
    setSelectedCategory(null);
    setSelectedPost(null);
    if (refresh) loadData();
  };

  const handleDelete = async () => {
    if (!deleteId || !deleteType) return;

    try {
      if (deleteType === "category") {
        await deleteKhawatirCategory(deleteId);
      } else {
        await deleteKhawatirPost(deleteId);
      }
      toast.success("تم الحذف بنجاح");
      loadData();
    } catch (error) {
      toast.error("حدث خطأ أثناء الحذف");
    } finally {
      setDeleteId(null);
      setDeleteType(null);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            إدارة النسيميات والخواطر
          </h1>
          <p className="text-muted-foreground mt-1">
            إدارة الأقسام والمقالات والصور الخاصة بمدونة الموقع
          </p>
        </div>
      </div>

      <Tabs defaultValue="posts" onValueChange={setActiveTab}>
        <div className="flex items-center justify-between mb-4">
          <TabsList>
            <TabsTrigger value="posts" className="gap-2">
              <FileText className="w-4 h-4" />
              المقالات
            </TabsTrigger>
            <TabsTrigger value="categories" className="gap-2">
              <LayoutGrid className="w-4 h-4" />
              الأقسام
            </TabsTrigger>
          </TabsList>

          <Button
            className="gap-2"
            onClick={() => {
              if (activeTab === "posts") {
                setSelectedPost(null);
                setPostDialogOpen(true);
              } else {
                setSelectedCategory(null);
                setCatDialogOpen(true);
              }
            }}
          >
            <Plus className="w-4 h-4" />
            {activeTab === "posts" ? "إضافة مقال جديد" : "إضافة قسم جديد"}
          </Button>
        </div>

        <TabsContent value="posts">
          <Card>
            <CardHeader>
              <CardTitle>جميع المقالات</CardTitle>
              <CardDescription>
                عرض وتعديل المقالات المنشورة في قسم الخواطر
              </CardDescription>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="flex justify-center py-12">
                  <Loader2 className="w-8 h-8 animate-spin text-primary" />
                </div>
              ) : posts.length === 0 ? (
                <div className="text-center py-12 border rounded-lg border-dashed">
                  <FileText className="w-12 h-12 mx-auto text-muted-foreground opacity-20 mb-3" />
                  <p className="text-muted-foreground">لا توجد مقالات مضافة</p>
                </div>
              ) : (
                <div className="rounded-md border overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="text-center">العنوان</TableHead>
                        <TableHead className="text-center">القسم</TableHead>
                        <TableHead className="text-center">الحالة</TableHead>
                        <TableHead className="text-center">
                          تاريخ النشر
                        </TableHead>
                        <TableHead className="text-center">الإجراءات</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {posts.map((post) => (
                        <TableRow key={post.id}>
                          <TableCell className="text-center">
                            {post.title}
                          </TableCell>
                          <TableCell className="text-center">
                            <Badge variant="outline" className="font-normal">
                              {post.category?.name || "-"}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-center">
                            {post.is_published ? (
                              <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-green-200">
                                منشور
                              </Badge>
                            ) : (
                              <Badge variant="secondary" className="opacity-70">
                                مسودة
                              </Badge>
                            )}
                          </TableCell>
                          <TableCell className="text-center text-sm text-muted-foreground">
                            {post.published_at
                              ? new Date(post.published_at).toLocaleDateString()
                              : "غير محدد"}
                          </TableCell>
                          <TableCell className="text-center">
                            <div className="flex items-center justify-center gap-2">
                              <Button
                                variant="ghost"
                                size="icon"
                                title="إدارة الصور"
                                onClick={() => handleManageImages(post)}
                              >
                                <ImageIcon className="w-4 h-4 text-blue-500" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleEditPost(post)}
                              >
                                <Pencil className="w-4 h-4 text-primary" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="text-destructive"
                                onClick={() => {
                                  setDeleteId(post.id);
                                  setDeleteType("post");
                                }}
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
        </TabsContent>

        <TabsContent value="categories">
          <Card>
            <CardHeader>
              <CardTitle>أقسام الخواطر</CardTitle>
              <CardDescription>
                إدارة التصنيفات الخاصة بالمقالات
              </CardDescription>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="flex justify-center py-12">
                  <Loader2 className="w-8 h-8 animate-spin text-primary" />
                </div>
              ) : categories.length === 0 ? (
                <div className="text-center py-12 border rounded-lg border-dashed">
                  <LayoutGrid className="w-12 h-12 mx-auto text-muted-foreground opacity-20 mb-3" />
                  <p className="text-muted-foreground">لا توجد أقسام مضافة</p>
                </div>
              ) : (
                <div className="rounded-md border overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="text-right">الاسم</TableHead>
                        <TableHead className="text-right">الوصف</TableHead>
                        <TableHead className="text-center">الحالة</TableHead>
                        <TableHead className="text-left">الإجراءات</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {categories.map((cat) => (
                        <TableRow key={cat.id}>
                          <TableCell className="font-semibold">
                            {cat.name}
                          </TableCell>
                          <TableCell className="max-w-xs truncate text-muted-foreground">
                            {cat.description || "-"}
                          </TableCell>
                          <TableCell className="text-center">
                            {cat.is_active ? (
                              <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-green-200">
                                نشط
                              </Badge>
                            ) : (
                              <Badge variant="secondary" className="opacity-70">
                                معطل
                              </Badge>
                            )}
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center justify-end gap-2">
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleEditCategory(cat)}
                              >
                                <Pencil className="w-4 h-4 text-primary" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="text-destructive"
                                onClick={() => {
                                  setDeleteId(cat.id);
                                  setDeleteType("category");
                                }}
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
        </TabsContent>
      </Tabs>

      <KhawatirCategoryDialog
        open={catDialogOpen}
        onClose={handleDialogClose}
        category={selectedCategory}
      />

      <KhawatirPostDialog
        open={postDialogOpen}
        onClose={handleDialogClose}
        post={selectedPost}
        categories={categories}
      />

      <KhawatirImagesDialog
        open={imagesDialogOpen}
        onClose={handleDialogClose}
        post={selectedPost}
      />

      <AlertDialog
        open={!!deleteId}
        onOpenChange={(open) => !open && setDeleteId(null)}
      >
        <AlertDialogContent dir="rtl">
          <AlertDialogHeader>
            <AlertDialogTitle>هل أنت متأكد من الحذف؟</AlertDialogTitle>
            <AlertDialogDescription>
              هذا الإجراء لا يمكن التراجع عنه. سيتم حذف{" "}
              {deleteType === "category" ? "القسم" : "المقال"} نهائياً وكل ما
              يتعلق به.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="flex-row-reverse justify-start gap-2">
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-white hover:bg-destructive/90"
            >
              تأكيد الحذف
            </AlertDialogAction>
            <AlertDialogCancel>إلغاء</AlertDialogCancel>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
