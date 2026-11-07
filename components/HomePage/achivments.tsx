import { BriefcaseBusiness, Earth, PenTool, Users } from "lucide-react";
import AnimatedAchievementCard from "./achivmentCard";
import { StatisticsResponse } from "@/types/statistics";
import { EditableText } from "@/components/editable/editable-text";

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

  if (!statistics || statistics?.data.length == 0) {
    return null;
  }

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <EditableText k="home.achievements.title" as="h2" className="text-4xl font-bold mb-4">
            إنجازاتنا
          </EditableText>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
          {statistics?.data?.map((stat, index) => (
            <AnimatedAchievementCard
              key={index}
              targetValue={stat.count}
              label={stat.title}
              icon={stat.icon_name}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
