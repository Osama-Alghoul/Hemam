"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Star, Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { submitReview } from "@/lib/api";
import toast from "react-hot-toast";

interface AddReviewFormProps {
  activityId: string | number;
  onSuccess?: () => void;
}

export default function AddReviewForm({
  activityId,
  onSuccess,
}: AddReviewFormProps) {
  const [rating, setRating] = useState(5);
  const [hover, setHover] = useState(0);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      person_name: "",
      comment: "",
    },
  });

  const onSubmit = async (data: any) => {
    setLoading(true);
    try {
      const payload = {
        ...data,
        activity_id: activityId,
        rating: rating,
      };

      const response = await submitReview(payload);
      const result = await response.json();

      if (response.ok) {
        toast.success(
          result.message || "شكرًا لتقييمك! سيتم مراجعة التقييم ونشره قريباً.",
        );
        reset();
        setRating(5);
        if (onSuccess) onSuccess();
      } else {
        toast.error(result.message || "حدث خطأ أثناء إرسال التقييم.");
      }
    } catch (error) {
      toast.error("حدث خطأ في الاتصال بالخادم.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4 bg-muted/30 p-6 rounded-2xl border border-border"
    >
      <h4 className="font-bold text-lg mb-2">أضف تقييمك</h4>

      <div>
        <Label className="block text-sm font-medium mb-1">الاسم الكامل</Label>
        <Input
          {...register("person_name", { required: "الاسم مطلوب" })}
          placeholder="أدخل اسمك..."
          className="rounded-xl"
        />
        {errors.person_name && (
          <span className="text-destructive text-xs mt-1">
            {errors.person_name.message}
          </span>
        )}
      </div>

      <div>
        <Label className="block text-sm font-medium mb-1">التقييم</Label>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              className="focus:outline-none"
              onClick={() => setRating(star)}
              onMouseEnter={() => setHover(star)}
              onMouseLeave={() => setHover(0)}
              aria-label={`star ${star}`}
            >
              <Star
                className={`h-6 w-6 transition-colors ${
                  star <= (hover || rating)
                    ? "fill-yellow-400 text-yellow-400"
                    : "fill-muted text-muted-foreground/30"
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      <div>
        <Label className="block text-sm font-medium mb-1">رأيك (اختياري)</Label>
        <Textarea
          {...register("comment")}
          placeholder="اكتب تجربتك هنا..."
          rows={3}
          className="rounded-xl resize-none"
        />
      </div>

      <Button
        type="submit"
        disabled={loading}
        className="w-full rounded-xl gap-2"
      >
        {loading ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Send className="h-4 w-4" />
        )}
        {loading ? "جاري الإرسال..." : "إرسال التقييم"}
      </Button>
    </form>
  );
}
