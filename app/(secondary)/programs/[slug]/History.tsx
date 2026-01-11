"use client";

import { useMemo } from "react";
import AnnualCard from "./AnnualCard";

export default function History({
  history,
}: {
  history: {
    year: number;
    images: { id: number; image: string }[];
    achievements: any[];
  }[];
}) {
  const sortedHistory = useMemo(() => {
    return [...history].sort((a, b) => b.year - a.year);
  }, [history]);
  return (
    <div className="space-y-16">
      {sortedHistory.map((entry, index) => (
        <div
          key={entry.year}
          className={`relative flex flex-col md:flex-row gap-8 ${
            index % 2 === 0 ? "md:flex-row-reverse" : ""
          }`}
        >
          {/* Year Badge */}
          <div className="shrink-0 md:absolute md:left-1/2 md:-translate-x-1/2 z-10">
            <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground font-bold text-lg shadow-lg">
              {entry.year}
            </div>
          </div>

          {/* Content Card */}

          <AnnualCard images={entry.images} achievements={entry.achievements} />
        </div>
      ))}
    </div>
  );
}
