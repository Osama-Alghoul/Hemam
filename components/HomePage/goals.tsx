import GoalCard from "./goalCard";
import { EditableText } from "@/components/editable/editable-text";
import { CardCollection } from "@/components/editable/cards/card-collection";
import { AddCardTile, CardControls, EditOnly } from "@/components/editable/cards/card-controls";
import type { CardItem } from "@/components/editable/cards/schemas";
import { CARD_ICONS } from "@/lib/card-icons";
import { getIsAdmin, getPageContent } from "@/lib/page-content";

type GoalCardValue = { id: string; icon: string; title: string; description: string };

/** Shown until an admin saves their own list (home.goals.cards). */
const DEFAULT_GOALS: GoalCardValue[] = [
  { id: "default-1", icon: "Target", title: "بناء القدرات", description: "تطوير مهارات الشباب وقدراتهم في مختلف المجالات" },
  { id: "default-2", icon: "Users", title: "التنمية المجتمعية", description: "المساهمة في بناء مجتمع واعٍ ومتطور" },
  { id: "default-3", icon: "Award", title: "التميز والإبداع", description: "تشجيع الإبداع والابتكار لدى الشباب" },
];

export default async function Goals() {
  const [content, isAdmin] = await Promise.all([getPageContent(), getIsAdmin()]);
  const saved = content["home.goals.cards"];
  const goals = Array.isArray(saved) ? (saved as GoalCardValue[]) : DEFAULT_GOALS;

  // Every card deleted: the section disappears (except for the admin in edit mode).
  if (goals.length === 0 && !isAdmin) return null;

  const cards = goals.map((goal) => {
    const Icon = CARD_ICONS[goal.icon];
    const card = (
      <GoalCard
        key={goal.id}
        icon={Icon ? <Icon className="h-8 w-8 mx-auto text-white" /> : null}
        title={goal.title}
        description={goal.description}
      />
    );
    return isAdmin ? (
      <CardControls key={goal.id} id={goal.id}>
        {card}
      </CardControls>
    ) : (
      card
    );
  });

  const section = (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <EditableText k="home.goals.title" as="h2" className="text-4xl font-bold text-center mb-12">
          أهداف المركز
        </EditableText>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards}
          {isAdmin && <AddCardTile />}
        </div>
      </div>
    </section>
  );

  if (!isAdmin) return section;

  const items: CardItem[] = goals.map(({ id, ...values }) => ({ id, values }));
  return (
    <CardCollection resource="goals" items={items} usingDefaults={!Array.isArray(saved)}>
      {goals.length === 0 ? <EditOnly>{section}</EditOnly> : section}
    </CardCollection>
  );
}
