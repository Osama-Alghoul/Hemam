import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Users, Clock } from "lucide-react";
import AnnualCard from "./AnnualCard";
import { AnnualProgramsID } from "@/types/annual";
import { getLocalizedContent } from "@/lib/utils";
import History from "./History";
import Link from "next/link";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { ImageCardWithModal } from "@/components/ui/imageCardWithModal";
import { Activity } from "react";
import ProgramReviewsDialog from "@/components/reviews/programReviewsDialog";

import { Metadata } from "next";
import toast from "react-hot-toast";
import { AdminShortcut } from "@/components/editable/admin-shortcut";

async function getAnnualProgram(id: string) {
  const BASE_URL = process.env.BASE_API_URL;
  const response = await fetch(`${BASE_URL}/api/v1/activities/${id}`, {
    cache: "no-store",
  });
  if (!response.ok) {
    toast.error("حدث خطأ غير متوقع.");
    throw new Error(`Failed to fetch program: ${response.status}`);
  }
  return response.json();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  try {
    const program = await getAnnualProgram(id);
    return {
      title: `${program.data.title.ar} - مركز همم`,
      description: program.data.description.ar,
    };
  } catch (error) {
    return {
      title: "البرنامج - مركز همم",
      description: "برنامج من مركز همم",
    };
  }
}

export default async function ProgramPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const program: AnnualProgramsID = await getAnnualProgram(id);

  return (
    <div className="min-h-screen">
      <AdminShortcut href={`/admin/programs?edit=${id}`} label="تعديل البرنامج في لوحة التحكم" />
      {/* Hero Section */}
      <section className="relative bg-primary text-primary-foreground py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <Badge
              variant="secondary"
              className="bg-primary-foreground/20 text-primary-foreground border-0 text-sm font-medium"
            >
              برنامج سنوي
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-balance">
              {getLocalizedContent(program.data.title)}
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/90 max-w-3xl mx-auto text-pretty leading-relaxed">
              {getLocalizedContent(program.data.description)}
            </p>

            {/* Program Details */}
            <div className="flex flex-wrap justify-center gap-6 pt-4">
              <div className="flex items-center gap-2 text-primary-foreground/90">
                <Clock className="h-5 w-5" />
                <span className="text-sm font-medium">
                  {getLocalizedContent(program.data.duration)}
                </span>
              </div>
              <div className="flex items-center gap-2 text-primary-foreground/90">
                <Users className="h-5 w-5" />
                <span className="text-sm font-medium">
                  {getLocalizedContent(program.data.capacity)}
                </span>
              </div>
              <div className="flex items-center gap-2 text-primary-foreground/90">
                <Calendar className="h-5 w-5" />
                <span className="text-sm font-medium">
                  {getLocalizedContent(program.data.applicationDeadline)}
                </span>
              </div>
            </div>

            {/* CTA Button */}
            <div className="pt-8 flex items-center justify-center gap-4">
              {program.data.isOpen ? (
                <Link href={`/programs/${program.data.id}/apply`}>
                  <Button
                    size="lg"
                    className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 text-base px-8 h-12 font-semibold"
                  >
                    سجل الان
                  </Button>
                </Link>
              ) : (
                <div className="space-y-3">
                  <Button
                    size="lg"
                    disabled
                    className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 disabled:opacity-50 disabled:cursor-not-allowed text-base px-8 h-12 font-semibold"
                  >
                    الانضمام مغلق
                  </Button>
                  <p className="text-sm text-primary-foreground/70">
                    التسجيل مغلق حاليا
                  </p>
                </div>
              )}
              <ProgramReviewsDialog
                activityId={program.data.id}
                activityTitle={getLocalizedContent(program.data.title)}
              />
            </div>
          </div>
        </div>
      </section>
      <Activity mode={program.data.carousel.length > 1 ? "visible" : "hidden"}>
        <section className="py-12 bg-muted/30">
          <div className="container mx-auto px-4">
            <Carousel
              opts={{
                align: "start",
                direction: "rtl",
              }}
              className="relative w-full max-w-full px-12"
            >
              <CarouselContent>
                {program.data.carousel.map((image, index) => (
                  <CarouselItem
                    key={index}
                    className="md:basis-1/4 lg:basis-1/5 basis-1/2 "
                  >
                    <ImageCardWithModal
                      title={""}
                      images={[image]}
                      description={""}
                      showHeader={false}
                      className="p-0"
                    />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="left-2" />
              <CarouselNext className="right-2" />
            </Carousel>
          </div>
        </section>
      </Activity>
      {/* History Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 text-balance">
                تاريخ البرنامج
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
                استكشف رحلتنا والإنجازات المذهلة مع المشاركين السابقين
              </p>
            </div>

            {/* Timeline */}
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2 hidden md:block" />

              <History history={program.data.history} />
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-accent text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h3 className="text-2xl md:text-4xl font-bold text-balance">
              مستعد للانضمام للموسم التالي؟
            </h3>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              {program.data.isOpen ? (
                <Link href={`/programs/${program.data.id}/apply`}>
                  <Button size="lg" className="font-semibold">
                    سجل الان
                  </Button>
                </Link>
              ) : (
                <Button size="lg" disabled className="font-semibold">
                  الانضمام مغلق
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
