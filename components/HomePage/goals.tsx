import { Target, Users, Award } from "lucide-react";
import GoalCard from "./goalCard";
import { EditableText } from "@/components/editable/editable-text";

export default function Goals() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <EditableText k="home.goals.title" as="h2" className="text-4xl font-bold text-center mb-12">
            أهداف المركز
          </EditableText>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: <Target className="h-8 w-8 mx-auto text-white" />,
              title: "بناء القدرات",
              description: "تطوير مهارات الشباب وقدراتهم في مختلف المجالات",
            },
            {
              icon: <Users className="h-8 w-8 mx-auto text-white"/>,
              title: "التنمية المجتمعية",
              description: "المساهمة في بناء مجتمع واعٍ ومتطور",
            },
            {
              icon: <Award className="h-8 w-8 mx-auto text-white"/>,
              title: "التميز والإبداع",
              description: "تشجيع الإبداع والابتكار لدى الشباب",
            },
          ].map((goal, index) => (
            <GoalCard
              key={index}
              icon={goal.icon}
              title={goal.title}
              description={goal.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
