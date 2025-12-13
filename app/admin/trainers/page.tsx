"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { getTrainers, deleteTrainer } from "@/lib/admin-api"
import { Plus, Edit, Trash2, Users, Phone, MailIcon } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { TrainerDialog } from "@/components/admin/trainer-dialog"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export default function TrainersPage() {
  const [trainers, setTrainers] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [selectedTrainer, setSelectedTrainer] = useState<any>(null)

  useEffect(() => {
    loadTrainers()
  }, [])

  const loadTrainers = async () => {
    try {
      const data = await getTrainers()
      setTrainers(data.data || data)
    } catch (error) {
      console.log("[v0] Load trainers error:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = (trainer: any) => {
    setSelectedTrainer(trainer)
    setDialogOpen(true)
  }

  const handleDelete = async () => {
    if (!selectedTrainer) return
    try {
      await deleteTrainer(selectedTrainer.id)
      await loadTrainers()
      setDeleteDialogOpen(false)
      setSelectedTrainer(null)
    } catch (error) {
      console.log("[v0] Delete error:", error)
    }
  }

  const handleDialogClose = (refresh?: boolean) => {
    setDialogOpen(false)
    setSelectedTrainer(null)
    if (refresh) loadTrainers()
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">المدربون</h1>
        </div>
        <Button onClick={() => setDialogOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          اضافة مدرب
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>جميع المدربين</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-8 text-muted-foreground">جار التحميل...</div>
          ) : trainers.length === 0 ? (
            <div className="text-center py-12">
              <Users className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">لا يوجد أي مدربين</p>
              <Button variant="outline" className="mt-4 bg-transparent" onClick={() => setDialogOpen(true)}>
                <Plus className="w-4 h-4 mr-2" />
                قم باضافة مدربك الأول
              </Button>
            </div>
          ) : (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>المدرب</TableHead>
                    <TableHead>Contact</TableHead>
                    <TableHead>التخصص</TableHead>
                    <TableHead>الخبرة</TableHead>
                    <TableHead>الحالة</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {trainers.map((trainer) => (
                    <TableRow key={trainer.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarImage src={trainer.image || trainer.photo} />
                            <AvatarFallback>
                              {trainer.name
                                ?.split(" ")
                                .map((n: string) => n[0])
                                .join("")
                                .toUpperCase() || "TR"}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium">{trainer.name}</p>
                            <p className="text-sm text-muted-foreground">{trainer.title}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          {trainer.email && (
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <MailIcon className="w-3.5 h-3.5" />
                              <span className="truncate max-w-[200px]">{trainer.email}</span>
                            </div>
                          )}
                          {trainer.phone && (
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <Phone className="w-3.5 h-3.5" />
                              <span>{trainer.phone}</span>
                            </div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>{trainer.specialty || trainer.field}</TableCell>
                      <TableCell>{trainer.experience_years ? `${trainer.experience_years} years` : "-"}</TableCell>
                      <TableCell>
                        <Badge variant={trainer.is_active ? "default" : "secondary"}>
                          {trainer.is_active ? "نشط" : "غير نشط"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button variant="ghost" size="icon" onClick={() => handleEdit(trainer)}>
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => {
                              setSelectedTrainer(trainer)
                              setDeleteDialogOpen(true)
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

      <TrainerDialog open={dialogOpen} onClose={handleDialogClose} trainer={selectedTrainer} />

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>هل انت متأكد؟</AlertDialogTitle>
            <AlertDialogDescription>
              سيقوم ذلك بحف المدرب بشكل كلي، لا يمكن التراجع عن هذا.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>الغاء</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground">
              حذف
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
