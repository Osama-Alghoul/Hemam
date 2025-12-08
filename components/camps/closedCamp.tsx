import { Calendar } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { type Camp } from "@/types/Camps";

export default function ClosedCamp({ image, title, description, start_date }: Camp) {
  const paddedDateString = start_date.replace(
    /-(\d)(?=-|T)/g,
    (match, p1) => `0${p1}`
  );

  const campDate = new Date(paddedDateString);
  const formattedDate = campDate.toLocaleDateString("ar-SA", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <Card className="overflow-hidden rounded-3xl opacity-75">
      <div className="aspect-4/3 bg-linear-to-br from-accent/20 to-primary/20 overflow-hidden relative">
        <img
          src={image || "/placeholder.svg"}
          alt={title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <Badge className="text-lg px-6 py-2 bg-red-500 text-white">
            مغلق التسجيل
          </Badge>
        </div>
      </div>
      <CardContent className="p-6">
        <h3 className="text-xl font-bold mb-2">{title}</h3>
        <p className="text-sm text-muted-foreground mb-3">{description}</p>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="h-4 w-4" />
          <span>{formattedDate}</span>
        </div>
      </CardContent>
    </Card>
  );
}
