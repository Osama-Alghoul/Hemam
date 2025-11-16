import { Mail, Phone } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import ContactFrom from "../contact/contactFrom";

export default function Contact() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4">تواصل معنا</h2>
          <p className="text-center text-muted-foreground mb-8 text-lg">
            نسعد بتواصلك معنا للإجابة على استفساراتك
          </p>
          <ContactFrom />

          {/* Contact Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <a href="tel:0524809090">
              <Card className="rounded-3xl">
                <CardContent className="p-6 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-linear-to-br from-accent to-primary flex items-center justify-center">
                    <Phone className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">اتصل بنا</p>
                    <p className="font-bold">0524809090</p>
                  </div>
                </CardContent>
              </Card>
            </a>
            <a href="mailto:rowadhimam@gmail.com">
              <Card className="rounded-3xl">
                <CardContent className="p-6 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-linear-to-br from-accent to-primary flex items-center justify-center">
                    <Mail className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">راسلنا</p>
                    <p className="font-bold">rowadhimam@gmail.com</p>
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
