import { Card, CardContent } from "../ui/card";
import { buttonVariants } from "../ui/button";
import { cn } from "@/lib/utils";
import { EditableLink } from "@/components/editable/editable-link";
import { ArrowLeft } from "lucide-react";
import { EditableText } from "@/components/editable/editable-text";

export default function Donation() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <Card className="rounded-3xl bg-linear-to-br from-accent/10 to-primary/10 border-2 border-primary/20">
            <CardContent className="p-8 text-center">
              <EditableText k="home.donation.title" as="h2" className="text-3xl font-bold mb-4">
            ساهم في دعم برامجنا
          </EditableText>
              <EditableText k="home.donation.text" as="p" className="text-muted-foreground mb-6 leading-relaxed">
            تبرعك يساهم في بناء جيل واعٍ ومتميز
          </EditableText>
              <EditableLink
                k="home.donation.cta"
                label="تبرع الآن"
                href="/donate"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "rounded-full bg-linear-to-r from-secondary to-primary text-white font-bold px-8",
                )}
              >
                <ArrowLeft className="mr-2 h-5 w-5" />
              </EditableLink>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
