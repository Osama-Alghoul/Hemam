"use client";

import { Star, Loader2, Search, Filter } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useEffect, useState, useMemo, useCallback } from "react";
import { getReviews } from "@/lib/api";
import { Input } from "../ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";

interface Review {
  id: number;
  person_name: string;
  activity?: {
    id: number;
    title: { ar: string; en: string };
  };
  rating: number;
  comment: string;
}

export default function ReviewsGrid() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  // Initialize state from URL params
  const [searchQuery, setSearchQuery] = useState(searchParams.get("q") || "");
  const [selectedActivity, setSelectedActivity] = useState<string>(
    searchParams.get("activity") || "all"
  );

  // Update URL function
  const createQueryString = useCallback(
    (name: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value === "all" || !value) {
        params.delete(name);
      } else {
        params.set(name, value);
      }
      return params.toString();
    },
    [searchParams]
  );

  // Handle filter changes
  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    const query = createQueryString("q", value);
    router.replace(`${pathname}?${query}`, { scroll: false });
  };

  const handleActivityChange = (value: string) => {
    setSelectedActivity(value);
    const query = createQueryString("activity", value);
    router.replace(`${pathname}?${query}`, { scroll: false });
  };

  // Sync state with URL when it changes (e.g. back/forward navigation)
  useEffect(() => {
    setSearchQuery(searchParams.get("q") || "");
    setSelectedActivity(searchParams.get("activity") || "all");
  }, [searchParams]);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const response = await getReviews();
        setReviews(response.data || []);
      } catch (error) {
        console.error("Error fetching reviews:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, []);

  const activities = useMemo(() => {
    const titles = reviews
      .map((r) => r.activity?.title.ar)
      .filter((title): title is string => !!title);
    return Array.from(new Set(titles));
  }, [reviews]);

  const filteredReviews = useMemo(() => {
    return reviews.filter((review) => {
      const searchLower = searchQuery.toLowerCase();
      const matchesSearch =
        review.person_name.toLowerCase().includes(searchLower) ||
        review.comment.toLowerCase().includes(searchLower);

      const matchesActivity =
        selectedActivity === "all" ||
        review.activity?.title.ar === selectedActivity;

      return matchesSearch && matchesActivity;
    });
  }, [reviews, searchQuery, selectedActivity]);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        {/* Filters Section */}
        <div className="mb-12 flex flex-col md:flex-row gap-4 items-center justify-between p-6 rounded-3xl border border-border">
          <div className="relative w-full md:max-w-md">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="ابحث في التقييمات..."
              className="pr-10 h-11 rounded-xl bg-background border-border"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <Select
              value={selectedActivity}
              onValueChange={handleActivityChange}
            >
              <SelectTrigger className="w-full md:w-[200px] h-11 rounded-xl bg-background border-border">
                <SelectValue placeholder="حسب البرنامج" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">جميع البرامج</SelectItem>
                {activities.map((activity) => (
                  <SelectItem key={activity} value={activity}>
                    {activity}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {filteredReviews.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground bg-muted/10 rounded-3xl border border-dashed border-border">
            <p className="text-lg">لا توجد تقييمات تطابق بحثك حالياً.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredReviews.map((review) => (
              <Card
                key={review.id}
                className="rounded-3xl hover:shadow-xl transition-all duration-300 border-border group overflow-hidden"
              >
                <CardContent className="p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xl">
                      {review.person_name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg group-hover:text-primary transition-colors">
                        {review.person_name}
                      </h3>
                      {review.activity && (
                        <p className="text-sm text-muted-foreground">
                          {review.activity.title.ar}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-1 mb-4">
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
                  <p className="text-muted-foreground leading-relaxed italic">
                    "{review.comment}"
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
