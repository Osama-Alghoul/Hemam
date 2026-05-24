"use client";

import React, { useRef, useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";

import {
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
} from "lucide-react";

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

const AnimatedAchievementCard = ({
  targetValue,
  label,
  icon,
}: {
  targetValue: string;
  label: string;
  icon: string;
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const currentCard = cardRef.current;
    if (!currentCard) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setInView(true);
          observer.unobserve(currentCard);
        }
      },
      { threshold: 0.4 },
    );

    observer.observe(currentCard);

    return () => {
      observer.unobserve(currentCard);
    };
  }, []);

  return (
    <Card ref={cardRef} className="rounded-3xl">
      <CardContent className="p-8 text-center md:px-8 px-4">
        {(() => {
          const IconComponent = iconMap[icon];
          return IconComponent ? (
            <IconComponent className="w-5 h-5 mx-auto" />
          ) : null;
        })()}
        <h3 className="text-4xl font-bold text-primary mb-2">
          {inView ? targetValue : "0"}
        </h3>
        <p className="text-muted-foreground">{label}</p>
      </CardContent>
    </Card>
  );
};

export default AnimatedAchievementCard;
