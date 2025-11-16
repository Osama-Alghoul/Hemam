import Link from "next/link";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { ArrowLeft } from "lucide-react";

export default function Donation() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <Card className="rounded-3xl bg-linear-to-br from-accent/10 to-primary/10 border-2 border-primary/20">
            <CardContent className="p-8 text-center">
              <h2 className="text-3xl font-bold mb-4">ساهم في دعم برامجنا</h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                تبرعك يساهم في بناء جيل واعٍ ومتميز
              </p>
              <Link href="/donate">
                <Button
                  size="lg"
                  className="rounded-full bg-linear-to-r from-secondary to-primary text-white font-bold px-8"
                >
                  تبرع الآن
                  <ArrowLeft className="mr-2 h-5 w-5" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
