import AnimatedAchievementCard from "./achivmentCard";
import { StatisticsResponse } from "@/types/statistics";
import { EditableText } from "@/components/editable/editable-text";
import { CardCollection } from "@/components/editable/cards/card-collection";
import { AddCardTile, CardControls, EditOnly } from "@/components/editable/cards/card-controls";
import type { CardItem } from "@/components/editable/cards/schemas";
import { getIsAdmin } from "@/lib/page-content";

export default async function Achievements() {
  const BASE_URL = process.env.BASE_API_URL;
  let statistics: StatisticsResponse | null = null;

  const [isAdmin] = await Promise.all([
    getIsAdmin(),
    (async () => {
      try {
        const res = await fetch(`${BASE_URL}/api/v1/statistics`, {
          cache: "no-store",
        });
        if (res.ok) statistics = await res.json();
      } catch (error) {
        console.error("Error fetching statistics:", error);
      }
    })(),
  ]);

  const stats = (statistics as StatisticsResponse | null)?.data ?? [];

  // No statistics: hidden, except for the admin in edit mode (to add some).
  // A failed request stays hidden for everyone (nothing reliable to edit).
  if (!statistics || (stats.length === 0 && !isAdmin)) {
    return null;
  }

  const section = (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <EditableText k="home.achievements.title" as="h2" className="text-4xl font-bold mb-4">
            إنجازاتنا
          </EditableText>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
          {stats.map((stat) => {
            const card = (
              <AnimatedAchievementCard
                key={stat.id}
                targetValue={stat.count}
                label={stat.title}
                icon={stat.icon_name}
              />
            );
            return isAdmin ? (
              <CardControls key={stat.id} id={stat.id}>
                {card}
              </CardControls>
            ) : (
              card
            );
          })}
          {isAdmin && <AddCardTile />}
        </div>
      </div>
    </section>
  );

  if (!isAdmin) return section;

  const items: CardItem[] = stats.map((stat) => ({
    id: stat.id,
    values: { icon_name: stat.icon_name, count: stat.count, title: stat.title },
  }));
  return (
    <CardCollection resource="statistics" items={items}>
      {stats.length === 0 ? <EditOnly>{section}</EditOnly> : section}
    </CardCollection>
  );
}
