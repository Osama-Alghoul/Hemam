import { Mail, Phone } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import ContactFrom from "../contact/contactFrom";
import { EditableText } from "@/components/editable/editable-text";
import { getSavedText, telHref } from "@/lib/page-content";

// Shared with the footer: one saved phone/email updates both places.
export const SITE_PHONE_DEFAULT = "0524809090";
export const SITE_EMAIL_DEFAULT = "rowadhimam@gmail.com";

export default async function Contact() {
  const [phone, email] = await Promise.all([
    getSavedText("site.phone"),
    getSavedText("site.email"),
  ]);

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <EditableText
            k="home.contact.title"
            as="h2"
            className="text-4xl font-bold text-center mb-4"
          >
            تواصل معنا
          </EditableText>
          <EditableText
            k="home.contact.subtitle"
            as="p"
            className="text-center text-muted-foreground mb-8 text-lg"
          >
            نسعد بتواصلك معنا للإجابة على استفساراتك
          </EditableText>
          <ContactFrom />

          {/* Contact Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <a href={telHref(phone ?? SITE_PHONE_DEFAULT)}>
              <Card className="rounded-3xl">
                <CardContent className="p-6 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-linear-to-br from-accent to-primary flex items-center justify-center">
                    <Phone className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <EditableText
                      k="home.contact.phone_label"
                      as="p"
                      className="text-sm text-muted-foreground"
                    >
                      اتصل بنا
                    </EditableText>
                    <EditableText k="site.phone" as="p" className="font-bold">
                      {SITE_PHONE_DEFAULT}
                    </EditableText>
                  </div>
                </CardContent>
              </Card>
            </a>
            <a href={`mailto:${email ?? SITE_EMAIL_DEFAULT}`}>
              <Card className="rounded-3xl">
                <CardContent className="p-6 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-linear-to-br from-accent to-primary flex items-center justify-center">
                    <Mail className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <EditableText
                      k="home.contact.email_label"
                      as="p"
                      className="text-sm text-muted-foreground"
                    >
                      راسلنا
                    </EditableText>
                    <EditableText k="site.email" as="p" className="font-bold">
                      {SITE_EMAIL_DEFAULT}
                    </EditableText>
                  </div>
                </CardContent>
              </Card>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
