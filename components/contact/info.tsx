import {
  ArrowLeft,
  Mail,
  MapPin,
  Phone,
  UserCheck,
} from "lucide-react";
import { Card, CardContent } from "../ui/card";
import InfoCard from "./infoCard";
import { EditableText } from "@/components/editable/editable-text";
import { EditableLink } from "@/components/editable/editable-link";
import { SITE_EMAIL_DEFAULT } from "@/components/HomePage/contact";

const titleClass = "font-bold text-lg mb-2";
const infoClass = "text-muted-foreground";

// Phone, email and address are the site-wide keys (also in the footer and
// the homepage contact section).
export default function Info() {
  return (
    <div className="space-y-6">
      <InfoCard
        title={<EditableText k="contact.phone_label" as="h3" className={titleClass}>الهاتف</EditableText>}
        info={<EditableText k="site.phone" as="p" className={infoClass}>+972524809090</EditableText>}
        Icon={Phone}
      />
      <InfoCard
        title={<EditableText k="contact.email_label" as="h3" className={titleClass}>البريد الإلكتروني</EditableText>}
        info={<EditableText k="site.email" as="p" className={infoClass}>{SITE_EMAIL_DEFAULT}</EditableText>}
        Icon={Mail}
      />
      <InfoCard
        title={<EditableText k="contact.address_label" as="h3" className={titleClass}>العنوان</EditableText>}
        info={<EditableText k="site.address" as="p" className={infoClass}>القدس - فلسطين</EditableText>}
        Icon={MapPin}
      />
      <Card className="rounded-3xl">
        <CardContent className="p-6 flex gap-4">
          <div className="w-12 h-12 rounded-full bg-linear-to-br from-accent to-primary flex items-center justify-center mb-4">
            <UserCheck className="h-6 w-6 text-white" />
          </div>
          <div>
            <EditableText k="contact.expert_title" as="h3" className={titleClass}>
              استشر خبير
            </EditableText>
            <p>
              <EditableLink
                k="contact.expert_link"
                label="استشر الان"
                href="/expert"
                className="flex gap-2.5 items-center"
              >
                <ArrowLeft className="h-5 w-5" />
              </EditableLink>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
