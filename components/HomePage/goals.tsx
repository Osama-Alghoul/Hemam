import { Card, CardContent } from "../ui/card";
import { Target, Users, Award } from "lucide-react";

export default function Goals() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12">أهداف المركز</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: Target,
              title: "بناء القدرات",
              description: "تطوير مهارات الشباب وقدراتهم في مختلف المجالات",
            },
            {
              icon: Users,
              title: "التنمية المجتمعية",
              description: "المساهمة في بناء مجتمع واعٍ ومتطور",
            },
            {
              icon: Award,
              title: "التميز والإبداع",
              description: "تشجيع الإبداع والابتكار لدى الشباب",
            },
          ].map((goal, index) => (
            <Card
              key={index}
              className="border-2 hover:border-primary transition-colors rounded-3xl"
            >
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-linear-to-br from-accent to-primary flex items-center justify-center">
                  <goal.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-3">{goal.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {goal.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
