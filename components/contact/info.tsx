import {
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Youtube,
} from "lucide-react";
import { Card, CardContent } from "../ui/card";
import InfoCard from "./infoCard";

export default function Info() {
  return (
    <div className="space-y-6">
      <InfoCard title="الهاتف" info="+970524809090" Icon={Phone} />
      <InfoCard
        title="البريد الإلكتروني"
        info="rowadhimam@gmail.com"
        Icon={Mail}
      />
      <InfoCard title="العنوان" info="القدس - فلسطين" Icon={MapPin} />

      <Card className="rounded-3xl bg-linear-to-br from-accent/10 to-primary/10">
        <CardContent className="p-6">
          <h3 className="font-bold text-lg mb-4">تابعنا على</h3>
          <div className="flex gap-3">
            <a
              href="https://www.facebook.com/rowwad.himam"
              target="_blank"
              className="w-10 h-10 rounded-full bg-linear-to-br from-accent to-primary flex items-center justify-center hover:opacity-80 transition-opacity"
            >
              <Facebook className="h-5 w-5 text-white" />
            </a>
            <a
              href="https://www.instagram.com/rowwad.himam/"
              target="_blank"
              className="w-10 h-10 rounded-full bg-linear-to-br from-accent to-primary flex items-center justify-center hover:opacity-80 transition-opacity"
            >
              <Instagram className="h-5 w-5 text-white" />
            </a>
            <a
              href="https://www.youtube.com/channel/UC951WVOa09tYJCAQ31CbqSQ"
              target="_blank"
              className="w-10 h-10 rounded-full bg-linear-to-br from-accent to-primary flex items-center justify-center hover:opacity-80 transition-opacity"
            >
              <Youtube className="h-5 w-5 text-white" />
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
