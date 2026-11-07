import Link from "next/link";
import { Button } from "../ui/button";
import { ArrowLeft } from "lucide-react";
import { EditableText } from "../editable/editable-text";

export default function Hero() {
  return (
    <section
      className="min-h-[600px] flex items-center justify-center text-white bg-cover"
      style={{ backgroundImage: "url('/HeroImage.jpg')" }}
    >
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-3xl mx-auto text-center text-primary">
          <EditableText
            k="home.hero.title"
            as="h1"
            className="text-3xl md:text-6xl font-bold mb-6 text-balance"
          >
            جِيْلٌ يَسْمُو وَأَحلامٌ تُشرق
          </EditableText>
          <EditableText
            k="home.hero.subtitle"
            as="p"
            className="text-xl md:text-2xl mb-8 text-balance leading-relaxed opacity-100 font-bold md:font-normal md:opacity-95"
          >
            نحن في همم نؤمن بقدرة الشباب على صنع التغيير وبناء المستقبل
          </EditableText>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/programs">
              <Button
                size="lg"
                className="rounded-full bg-white text-primary hover:bg-white/90 font-bold px-8 py-6 text-lg shadow-[4px_4px_1px_-1px_#808080] border-2 border-primary"
              >
                تعرف على برامجنا السنوية
                <ArrowLeft className="mr-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/about">
              <Button
                size="lg"
                variant="outline"
                className="rounded-full border-2 border-secondary text-secondary hover:bg-white hover:text-primary hover:border-primary shadow-[4px_4px_1px_-1px_#808080] font-bold px-8 py-6 text-lg"
              >
                عن همم
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
