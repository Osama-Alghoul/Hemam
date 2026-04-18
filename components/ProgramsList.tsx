"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { getLocalizedContent } from "@/lib/utils";
import type { AnnualProgramsProps } from "@/types/annual";

interface ProgramsListProps {
  initialPrograms: AnnualProgramsProps;
}

export default function ProgramsList({ initialPrograms }: ProgramsListProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPrograms = useMemo(() => {
    return initialPrograms.data.filter((program) => {
      const title = getLocalizedContent(program.title).toLowerCase();
      return title.includes(searchQuery.toLowerCase());
    });
  }, [initialPrograms, searchQuery]);

  return (
    <div>
      <div className="relative max-w-md mx-auto mb-12">
        <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground h-5 w-5" />
        <Input
          placeholder="ابحث عن برنامج..."
          className="pr-10 rounded-full bg-white shadow-sm border-slate-200"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {filteredPrograms.length > 0 ? (
        <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-8">
          {filteredPrograms.map((program, index) => (
            <Card
              className="h-full flex flex-col hover:shadow-xl transition-shadow rounded-3xl overflow-hidden group pt-0"
              key={index}
            >
              <CardHeader className="p-0">
                <div className="w-full overflow-hidden">
                  <Image
                    src={program.image || "/placeholder.svg"}
                    alt={getLocalizedContent(program.title)}
                    className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-300"
                    width={400}
                    height={200}
                    priority={index < 2}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
              </CardHeader>
              <CardContent className="flex-1 px-6 py-0">
                <div className="h-full flex flex-col pt-4">
                  <h2 className="text-2xl font-bold mb-3">
                    {getLocalizedContent(program.title)}
                  </h2>
                  <p className="text-muted-foreground mb-4 leading-relaxed line-clamp-3">
                    {getLocalizedContent(program.description)}
                  </p>
                </div>
              </CardContent>
              <CardFooter className="pb-6">
                <div className="flex gap-4 items-center">
                  <Link
                    href={`/programs/${program.id}/apply`}
                    className="bg-primary text-white font-medium px-4 py-2 rounded-full"
                  >
                    <span>التسجيل</span>
                  </Link>
                  <Link
                    href={`/programs/${program.id}`}
                    className="flex items-center gap-2 text-primary font-medium group-hover:gap-3 transition-all"
                  >
                    <span>عرض التفاصيل</span>
                    <ArrowLeft className="h-4 w-4" />
                  </Link>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-xl text-muted-foreground">
            لم يتم العثور على برامج تطابق بحثك.
          </p>
        </div>
      )}
    </div>
  );
}
