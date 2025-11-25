import {
  ArrowLeft,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  UserCheck,
  Youtube,
} from "lucide-react";
import { Card, CardContent } from "../ui/card";
import InfoCard from "./infoCard";
import Link from "next/link";

export default function Info() {
  return (
    <div className="space-y-6">
      <InfoCard title="الهاتف" info="+972524809090" Icon={Phone} />
      <InfoCard
        title="البريد الإلكتروني"
        info="rowadhimam@gmail.com"
        Icon={Mail}
      />
      <InfoCard title="العنوان" info="القدس - فلسطين" Icon={MapPin} />
      <Card className="rounded-3xl">
        <CardContent className="p-6 flex gap-4">
          <div className="w-12 h-12 rounded-full bg-linear-to-br from-accent to-primary flex items-center justify-center mb-4">
            <UserCheck className="h-6 w-6 text-white" />
          </div>
          <div>
            <h3 className="font-bold text-lg mb-2">استشر خبير</h3>
            <p>
              <Link href="/expert" className="flex gap-2.5 items-center">
                استشر الان <ArrowLeft className="h-5 w-5" />
              </Link>
            </p>
          </div>
        </CardContent>
      </Card>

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
