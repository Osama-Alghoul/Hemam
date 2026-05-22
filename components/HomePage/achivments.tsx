import { BriefcaseBusiness, Earth, PenTool, Users } from "lucide-react";
import AnimatedAchievementCard from "./achivmentCard";
import { StatisticsResponse } from "@/types/statistics";

export default async function Achievements() {
  const BASE_URL = process.env.BASE_API_URL;
  let statistics: StatisticsResponse | null = null;

  try {
    const res = await fetch(`${BASE_URL}/api/v1/statistics`, {
      cache: "no-store",
    });

    if (res.ok) {
      statistics = await res.json();
    }
  } catch (error) {
    console.error("Error fetching statistics:", error);
  }

  if (!statistics) {
    return null;
  }

  const safeStats = statistics.data;

  const stats = [
    {
      value: safeStats.beneficiaries_count ?? 1000,
      label: "مستفيد ومستفيدة",
      icon: <Earth className="h-8 w-8 mx-auto mb-3 text-primary" />,
    },
    {
      value: safeStats.institutions_count ?? 150,
      label: "تطوير مؤسسات وفِرق",
      icon: <BriefcaseBusiness className="h-8 w-8 mx-auto mb-3 text-primary" />,
    },
    {
      value: safeStats.trainings_count ?? 20,
      label: "تدريب وتأهيل للشباب",
      icon: <Users className="h-8 w-8 mx-auto mb-3 text-primary" />,
    },
    {
      value: safeStats.consultations_count ?? 500,
      label: "إستشارات تربوية",
      icon: <PenTool className="h-8 w-8 mx-auto mb-3 text-primary" />,
    },
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">إنجازاتنا</h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
          {stats?.map((stat, index) => (
            <AnimatedAchievementCard
              key={index}
              targetValue={stat.value}
              label={stat.label}
              icon={stat.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
