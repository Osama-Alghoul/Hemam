import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Users, Clock } from "lucide-react";
import AnnualCard from "./AnnualCard";
import { AnnualProgramsID } from "@/types/annual";
import { getLocalizedContent } from "@/lib/utils";

export default async function ProgramPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const GetAnnualProgram = async (slug: string) => {
    const NEXT_URL = process.env.NEXT_PUBLIC_API;
    const response = await fetch(`${NEXT_URL}/api/v1/annual-programs/${slug}`, {
      cache: "no-store",
    });
    const data = await response.json();
    return data;
  };
  const { slug } = await params;
  const program: AnnualProgramsID = await GetAnnualProgram(slug);

  return (
    <div className="min-h-screen">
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
            <div className="pt-8">
              <Button
                size="lg"
                disabled={!program.data.isOpen}
                className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 disabled:opacity-50 disabled:cursor-not-allowed text-base px-8 h-12 font-semibold"
              >
                {program.data.isOpen ? "سجل الان" : "الانضمام مغلق"}
              </Button>
              {!program.data.isOpen && (
                <p className="text-sm text-primary-foreground/70 mt-3">
                  التسجيل مغلق حاليا
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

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

              <div className="space-y-16">
                {program.data.history.map((entry, index) => (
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

                    <AnnualCard
                      image={
                        Array.isArray(entry.image) ? entry.image : [entry.image]
                      }
                      achievements={entry.achievements}
                    />
                  </div>
                ))}
              </div>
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
              <Button
                size="lg"
                disabled={!program.data.isOpen}
                className="font-semibold"
              >
                {program.data.isOpen ? "سجل الان" : "Join Waitlist"}
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
