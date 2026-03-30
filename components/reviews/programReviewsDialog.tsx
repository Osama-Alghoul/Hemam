"use client";

import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Star, Loader2, MessageSquare } from "lucide-react";
import { getActivityReviews } from "@/lib/api";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Plus, X } from "lucide-react";
import AddReviewForm from "./addReviewForm";

interface Review {
  id: number;
  person_name: string;
  rating: number;
  comment: string;
}

interface ProgramReviewsDialogProps {
  activityId: string | number;
  activityTitle: string;
}

export default function ProgramReviewsDialog({
  activityId,
  activityTitle,
}: ProgramReviewsDialogProps) {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    if (open) {
      const fetchReviews = async () => {
        setLoading(true);
        try {
          const response = await getActivityReviews(activityId);
          setReviews(response.data || []);
        } catch (error) {
          console.error("Error fetching activity reviews:", error);
        } finally {
          setLoading(false);
        }
      };
      fetchReviews();
    }
  }, [open, activityId]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          size="lg"
          className="bg-primary border border-primary-foreground text-primary-foreground hover:bg-primary/90 text-base px-8 h-12 font-semibold"
        >
          تقييمات المشاركين
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl p-8">
        <DialogHeader className="mb-6">
          <DialogTitle className="text-2xl font-bold flex items-center gap-2">
            <MessageSquare className="h-6 w-6 text-primary" />
            ماذا يقول المشاركون عن {activityTitle}
          </DialogTitle>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowForm(!showForm)}
            className="rounded-full text-primary hover:text-primary hover:bg-primary/10 gap-2"
          >
            {showForm ? (
              <X className="h-4 w-4" />
            ) : (
              <Plus className="h-4 w-4" />
            )}
            {showForm ? "إلغاء" : "أضف تقييمك"}
          </Button>
        </DialogHeader>

        {showForm && (
          <div className="mb-8 animate-in fade-in slide-in-from-top-4 duration-300">
            <AddReviewForm
              activityId={activityId}
              onSuccess={() => setShowForm(false)}
            />
          </div>
        )}

        {loading ? (
          <div className="flex justify-center items-center py-12">
            <Loader2 className="h-10 w-10 animate-spin text-primary" />
          </div>
        ) : reviews.length > 0 ? (
          <div className="space-y-4">
            {reviews.map((review) => (
              <Card
                key={review.id}
                className="rounded-2xl border-border bg-muted/30"
              >
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-lg">{review.person_name}</h4>
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < review.rating
                              ? "fill-yellow-400 text-yellow-400"
                              : "fill-muted text-muted-foreground/30"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-muted-foreground leading-relaxed italic">
                    "{review.comment}"
                  </p>
                </CardContent>
              </Card>
            ))}

            <div className="pt-6 border-t border-border flex justify-center">
              <Link
                href={`/reviews?activity=${encodeURIComponent(activityTitle)}`}
              >
                <Button variant="outline" className="rounded-full px-8">
                  اعرض كل التقييمات
                </Button>
              </Link>
            </div>
          </div>
        ) : (
          <div className="text-center py-12 text-muted-foreground">
            <p className="text-lg">لا توجد تقييمات لهذا البرنامج حتى الآن.</p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
