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
import { getContacts, markContactRead, deleteContact } from "@/lib/admin-api";
import { Mail, Trash2, Check } from "lucide-react";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { type ContactsAdmin } from "@/types/contacts-admin";
import toast from "react-hot-toast";

export default function ContactsPage() {
  const [contacts, setContacts] = useState<ContactsAdmin[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [detailDialogOpen, setDetailDialogOpen] = useState(false);
  const [selectedContact, setSelectedContact] = useState<any>(null);
  const [filter, setFilter] = useState<"all" | "unread" | "read">("all");

  useEffect(() => {
    loadContacts();
  }, [filter]);

  const loadContacts = async () => {
    try {
      const data = await getContacts(filter === "all" ? undefined : filter);
      const contactsArray = Array.isArray(data)
        ? data
        : data.data && Array.isArray(data.data)
          ? data.data
          : [];
      setContacts(contactsArray);
    } catch (error) {
      toast.error("حدث خطأ غير متوقع.");
      setContacts([]);
    } finally {
      setLoading(false);
    }
  };

  const handleMarkRead = async (id: number) => {
    try {
      await markContactRead(id);
      await loadContacts();
    } catch (error) {
      toast.error("حدث خطأ غير متوقع.");
    }
  };

  const handleDelete = async () => {
    if (!selectedContact) return;
    try {
      await deleteContact(selectedContact.id);
      await loadContacts();
      setDeleteDialogOpen(false);
      setSelectedContact(null);
    } catch (error) {
      toast.error("حدث خطأ غير متوقع.");
    }
  };

  const handleViewDetails = (contact: any) => {
    setSelectedContact(contact);
    setDetailDialogOpen(true);
    if (contact.status === "unread") {
      handleMarkRead(contact.id);
    }
  };

  const filteredContacts = Array.isArray(contacts)
    ? filter === "all"
      ? contacts
      : contacts.filter((c) => c.is_read === (filter === "read"))
    : [];
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">التواصلات</h1>
          <p className="text-muted-foreground mt-1">
            طلبات التواصل من المستخدمين
          </p>
        </div>
      </div>

      <Tabs
        value={filter}
        onValueChange={(v) => setFilter(v as any)}
        className="space-y-4"
      >
        <TabsList>
          <TabsTrigger value="all">جميع الرسائل</TabsTrigger>
          <TabsTrigger value="unread">غير مقروءة</TabsTrigger>
          <TabsTrigger value="read">مقروءة</TabsTrigger>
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
          ) : filteredContacts.length === 0 ? (
            <Card>
              <CardContent className="pt-6">
                <div className="text-center py-12">
                  <Mail className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">لا يوجد رسائل هنا</p>
                </div>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {filteredContacts.map((contact) => (
                <Card
                  key={contact.id}
                  className={`cursor-pointer hover:border-primary/50 transition-colors ${
                    !contact.is_read ? "border-l-4 border-l-primary" : ""
                  }`}
                  onClick={() => handleViewDetails(contact)}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <CardTitle className="text-lg">
                            {contact.name}
                          </CardTitle>
                          {!contact.is_read && (
                            <Badge
                              variant="secondary"
                              className="bg-primary/10 text-primary"
                            >
                              جديد
                            </Badge>
                          )}
                        </div>
                        <CardDescription className="mt-1">
                          <div className="flex items-center gap-4 text-sm">
                            <span>{contact.email}</span>
                            {contact.phone && <span>{contact.phone}</span>}
                          </div>
                        </CardDescription>
                      </div>
                      <div className="flex items-center gap-2">
                        {!contact.is_read ? (
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleMarkRead(contact.id);
                            }}
                          >
                            <Check className="w-4 h-4" />
                          </Button>
                        ) : null}
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedContact(contact);
                            setDeleteDialogOpen(true);
                          }}
                        >
                          <Trash2 className="w-4 h-4 text-destructive" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {contact.message}
                    </p>
                    <p className="text-xs text-muted-foreground mt-2">
                      {new Date(contact.created_at).toLocaleDateString(
                        "en-US",
                        {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        },
                      )}
                    </p>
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
            <DialogTitle>تفاصيل الرسالة</DialogTitle>
            <DialogDescription>
              رسالة من {selectedContact?.name}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>الاسم</Label>
                <p className="text-sm mt-1">{selectedContact?.name}</p>
              </div>
              <div>
                <Label>الايميل</Label>
                <p className="text-sm mt-1">{selectedContact?.email}</p>
              </div>
            </div>
            {selectedContact?.phone && (
              <div>
                <Label>الجوال</Label>
                <p className="text-sm mt-1">{selectedContact?.phone}</p>
              </div>
            )}
            {selectedContact?.subject && (
              <div>
                <Label>الموضوع</Label>
                <p className="text-sm mt-1">{selectedContact?.subject}</p>
              </div>
            )}
            <div>
              <Label>الرسالة</Label>
              <div className="mt-2 p-4 bg-muted rounded-lg">
                <p className="text-sm whitespace-pre-wrap">
                  {selectedContact?.message}
                </p>
              </div>
            </div>
            <div>
              <Label>تم الاستلام</Label>
              <p className="text-sm mt-1">
                {selectedContact?.created_at &&
                  new Date(selectedContact.created_at).toLocaleDateString(
                    "en-US",
                    {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    },
                  )}
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>هل انت متأكد؟</AlertDialogTitle>
            <AlertDialogDescription>
              سيقوم هذا بحذف الرسالة بشكل تام، هل ترغب في المتابعة؟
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
