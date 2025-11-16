import { ArrowLeft, BriefcaseBusiness, Earth, icons, PenTool, TrendingUp, Users } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import Link from "next/link";

export default function Achievements() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">إنجازاتنا</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {[
            { value: 150000, label: "مستفيد ومستفيدة", icon: <Earth className="h-8 w-8 mx-auto mb-3 text-primary"/> },
            { value: 30, label: "تطوير مؤسسات وفِرق", icon: <BriefcaseBusiness className="h-8 w-8 mx-auto mb-3 text-primary"/> },
            { value: "5,000", label: "تدريب وتأهيل للشباب", icon: <Users className="h-8 w-8 mx-auto mb-3 text-primary"/> },
            { value: "300", label: "إستشارات تربوية", icon: <PenTool className="h-8 w-8 mx-auto mb-3 text-primary"/> },
          ].map((stat, index) => (
            <Card key={index} className="rounded-3xl">
              <CardContent className="p-8 text-center">
                {stat.icon}
                <h3 className="text-4xl font-bold text-primary mb-2">
                  {stat.value}
                </h3>
                <p className="text-muted-foreground">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
