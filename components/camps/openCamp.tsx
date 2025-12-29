import { Calendar, MapPin, MessageCircle, Users } from "lucide-react";
import { Badge } from "../ui/badge";
import { Card, CardContent } from "../ui/card";
import Link from "next/link";
import { Button } from "../ui/button";
import { Camp } from "@/types/Camps";
import Image from "next/image";

export default function OpenCamp({
  image,
  title,
  description,
  start_date,
  locations,
  capacity,
  id,
}: Camp) {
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
    <Card className="overflow-hidden rounded-3xl hover:shadow-xl transition-shadow md:flex-row items-center p-0">
      <div className="w-[400px] bg-linear-to-br from-accent/20 to-primary/20 overflow-hidden">
        <Image
          src={image || "/placeholder.svg"}
          alt={title}
          className="w-full h-full object-cover"
          width={400}
          height={300}
        />
      </div>
      <CardContent className="md:p-8 p-4">
        <Badge className="mb-3 bg-green-500 text-white">مفتوح للتسجيل</Badge>
        <h3 className="text-2xl font-bold mb-3">{title}</h3>
        <p className="text-muted-foreground mb-6 leading-relaxed">
          {description}
        </p>
        <div className="space-y-3 mb-6">
          <div className="flex items-center gap-3 text-muted-foreground">
            <Calendar className="h-5 w-5 text-primary" />
            <span>{formattedDate}</span>
          </div>
          <div className="flex items-center gap-3 text-muted-foreground">
            <MapPin className="h-5 w-5 text-primary" />
            <span>{locations.join(" - ")}</span>
          </div>
          <div className="flex items-center gap-3 text-muted-foreground">
            <Users className="h-5 w-5 text-primary" />
            <span>{capacity} مشارك</span>
          </div>
        </div>
        <div className="flex gap-3">
          <Link href={`/camps/open/${id}`} className="flex-1">
            <Button className="w-full rounded-full bg-linear-to-r from-secondary to-primary text-white font-bold">
              عرض التفاصيل
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
