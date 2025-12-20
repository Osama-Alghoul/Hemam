import { BriefcaseBusiness, Earth, PenTool, Users } from "lucide-react";
import AnimatedAchievementCard from "./achivmentCard";
import { Statistics } from "@/types/statistics";

export default async function Achievements() {
  const NEXT_URL = process.env.NEXT_PUBLIC_API;
  const res = await fetch(`${NEXT_URL}/api/guest/homepage/statistics`, {
    cache: "force-cache",
  });

  const statistics: Statistics = await res.json();

  const stats = [
    {
      value: statistics.data.beneficiaries_count,
      label: "مستفيد ومستفيدة",
      icon: <Earth className="h-8 w-8 mx-auto mb-3 text-primary" />,
    },
    {
      value: statistics.data.institutions_count,
      label: "تطوير مؤسسات وفِرق",
      icon: <BriefcaseBusiness className="h-8 w-8 mx-auto mb-3 text-primary" />,
    },
    {
      value: statistics.data.trainings_count,
      label: "تدريب وتأهيل للشباب",
      icon: <Users className="h-8 w-8 mx-auto mb-3 text-primary" />,
    },
    {
      value: statistics.data.consultations_count,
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
          {stats.map((stat, index) => (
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
