import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Calendar, Users, Award, Clock } from "lucide-react";
import Image from "next/image";
import { ImageCardWithModal } from "@/components/ui/imageCardWithModal";

// Mock data for different programs
const programs = {
  "summer-leadership": {
    title: "Summer Leadership Program",
    description:
      "An intensive 8-week program designed to develop the next generation of leaders through hands-on projects, mentorship, and real-world challenges. Participants will work in teams to solve community problems while building essential leadership skills.",
    isOpen: true,
    applicationDeadline: "March 15, 2025",
    duration: "8 weeks",
    capacity: "50 participants",
    history: [
      {
        year: 2024,
        image: "/diverse-team-collaborating-on-project.jpg",
        achievements: [
          "Launched 12 community impact projects",
          "85% participants received leadership certifications",
          "Partnered with 8 Fortune 500 companies",
          "Raised $250K for social initiatives",
        ],
      },
      {
        year: 2023,
        image: "/students-presenting-to-business-leaders.jpg",
        achievements: [
          "10 community projects successfully completed",
          "92% participant satisfaction rate",
          "Established partnerships with 6 major corporations",
          "Alumni network grew to 500+ members",
        ],
      },
      {
        year: 2022,
        image: "/youth-leadership-workshop-session.jpg",
        achievements: [
          "First cohort of 40 participants graduated",
          "Created 8 sustainable community initiatives",
          "Won National Youth Leadership Award",
          "100% participants reported skill improvement",
        ],
      },
    ],
  },
  "tech-innovators": {
    title: "Tech Innovators Fellowship",
    description:
      "A cutting-edge program that brings together aspiring technologists to build innovative solutions. Through workshops, hackathons, and industry mentorship, fellows learn to create technology that makes a difference.",
    isOpen: false,
    applicationDeadline: "Applications closed",
    duration: "12 weeks",
    capacity: "30 fellows",
    history: [
      {
        year: 2024,
        image: "/developers-coding-together-at-hackathon.jpg",
        achievements: [
          "15 startups launched by alumni",
          "Secured $2M in seed funding",
          "Built 25+ open-source projects",
          "3 apps reached 100K+ downloads",
        ],
      },
      {
        year: 2023,
        image: "/tech-team-working-on-ai-project.jpg",
        achievements: [
          "Won 5 national hackathons",
          "Created AI-powered education platform",
          "Published 10 technical research papers",
          "Partnered with Google and Microsoft",
        ],
      },
    ],
  },
  "creative-arts": {
    title: "رواحل المجد",
    description:
      "رواحل المجد هي رحلة روحانية لأداء مناسك العمرة مع ثلة مباركة من الطلاب والطالبات الذين يريدون تربية قلوبهم وتزكية نفوسهم , والتي تضمنت الكثير من المجاس العلمية ومن تعلم حديث رسول الله ﷺ .رواحل المجد = مَركبٌ في رحلة القلب مع الخالق ❤",
    isOpen: true,
    applicationDeadline: "ابريل 1, 2025",
    duration: "6 شهور",
    capacity: "20 مشارك",
    history: [
      {
        year: 2024,
        image: [
          "/projects/Almagd.jpg",
          "/anuual/anuual31.jpg",
          "/anuual/anuual31.jpg",
        ],
        achievements: ["انجاز 1", "انجاز 2", "انجاز 3", "انجاز 4"],
      },
      {
        year: 2023,
        image: [
          "/anuual/anuual21.jpg",
          "/anuual/anuual22.jpg",
          "/anuual/anuual23.jpg",
        ],
        achievements: ["انجاز 1", "انجاز 2", "انجاز 3", "انجاز 4"],
      },
      {
        year: 2022,
        image: [
          "/anuual/anuual11.jpg",
          "/anuual/anuual12.jpg",
          "/anuual/anuual13.jpg",
        ],
        achievements: ["انجاز 1", "انجاز 2", "انجاز 3", "انجاز 4"],
      },
    ],
  },
};

export default async function ProgramPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const program = programs[slug as keyof typeof programs];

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
              {programs["creative-arts"].title}
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/90 max-w-3xl mx-auto text-pretty leading-relaxed">
              {programs["creative-arts"].description}
            </p>

            {/* Program Details */}
            <div className="flex flex-wrap justify-center gap-6 pt-4">
              <div className="flex items-center gap-2 text-primary-foreground/90">
                <Clock className="h-5 w-5" />
                <span className="text-sm font-medium">
                  {programs["creative-arts"].duration}
                </span>
              </div>
              <div className="flex items-center gap-2 text-primary-foreground/90">
                <Users className="h-5 w-5" />
                <span className="text-sm font-medium">
                  {programs["creative-arts"].capacity}
                </span>
              </div>
              <div className="flex items-center gap-2 text-primary-foreground/90">
                <Calendar className="h-5 w-5" />
                <span className="text-sm font-medium">
                  {programs["creative-arts"].applicationDeadline}
                </span>
              </div>
            </div>

            {/* CTA Button */}
            <div className="pt-8">
              <Button
                size="lg"
                disabled={!programs["creative-arts"].isOpen}
                className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 disabled:opacity-50 disabled:cursor-not-allowed text-base px-8 h-12 font-semibold"
              >
                {programs["creative-arts"].isOpen
                  ? "سجل الان"
                  : "Applications Closed"}
              </Button>
              {!programs["creative-arts"].isOpen && (
                <p className="text-sm text-primary-foreground/70 mt-3">
                  Applications will open again soon. Join our waitlist to be
                  notified.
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
                {programs["creative-arts"].history.map((entry, index) => (
                  <div
                    key={entry.year}
                    className={`relative flex flex-col md:flex-row gap-8 items-start ${
                      index % 2 === 0 ? "md:flex-row-reverse" : ""
                    }`}
                  >
                    {/* Year Badge */}
                    <div className="flex-shrink-0 md:absolute md:left-1/2 md:-translate-x-1/2 z-10">
                      <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground font-bold text-lg shadow-lg">
                        {entry.year}
                      </div>
                    </div>

                    {/* Content Card */}
                    <Card
                      className={`flex-1 overflow-hidden py-0 ${
                        index % 2 === 0
                          ? "md:mr-[calc(15%+2rem)]"
                          : "md:ml-[calc(15%+2rem)]"
                      }`}
                    >
                      <div className="relative h-64 md:h-80 overflow-hidden">
                        <Image
                          src={entry.image[0] || "/placeholder.svg"}
                          alt={`${programs["creative-arts"].title} ${entry.year}`}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="p-6 md:p-8">
                        <div className="flex items-center gap-2 mb-4">
                          <Award className="h-5 w-5 text-primary" />
                          <h3 className="text-xl font-semibold">الانجازات</h3>
                        </div>
                        <ul className="space-y-3">
                          {entry.achievements.map((achievement, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-3 text-muted-foreground"
                            >
                              <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                              <span className="text-sm leading-relaxed">
                                {achievement}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </Card>

                    {/* Spacer for alternating layout */}
                    <div className="hidden md:block flex-1" />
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
                disabled={!programs["creative-arts"].isOpen}
                className="font-semibold"
              >
                {programs["creative-arts"].isOpen
                  ? "سجل الان"
                  : "Join Waitlist"}
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="font-semibold bg-transparent"
              >
                باقي المواسم
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
