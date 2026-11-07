import { Card, CardContent } from "../ui/card";

export default function InfoCard({
  title,
  info,
  Icon,
}: {
  title: React.ReactNode;
  info: React.ReactNode;
  Icon: any;
}) {
  return (
    <Card className="rounded-3xl">
      <CardContent className="p-6 flex gap-4">
        <div className="w-12 h-12 rounded-full bg-linear-to-br from-accent to-primary flex items-center justify-center mb-4">
          <Icon className="h-6 w-6 text-white" />
        </div>
        <div>
          {typeof title === "string" ? <h3 className="font-bold text-lg mb-2">{title}</h3> : title}
          {typeof info === "string" ? <p className="text-muted-foreground">{info}</p> : info}
        </div>
      </CardContent>
    </Card>
  );
}
