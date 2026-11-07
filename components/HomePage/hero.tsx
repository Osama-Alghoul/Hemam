import { ArrowLeft } from "lucide-react";
import { buttonVariants } from "../ui/button";
import { cn } from "@/lib/utils";
import { EditableText } from "../editable/editable-text";
import { EditableLink } from "../editable/editable-link";
import { EditableImage } from "../editable/editable-image";

export const HERO_BACKGROUND_DEFAULT = "/HeroImage.jpg";

export default function Hero() {
  return (
    <EditableImage
      k="home.hero.background"
      fallback={HERO_BACKGROUND_DEFAULT}
      label="صورة الخلفية"
      layout="block"
      maxWidth={1920}
    >
      {(src) => (
        <section
          className="min-h-[600px] flex items-center justify-center text-white bg-cover"
          style={{ backgroundImage: `url(${JSON.stringify(src)})` }}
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
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <EditableLink
                  k="home.hero.cta_primary"
                  label="تعرف على برامجنا السنوية"
                  href="/programs"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "rounded-full bg-white text-primary hover:bg-white/90 font-bold px-8 py-6 text-lg shadow-[4px_4px_1px_-1px_#808080] border-2 border-primary",
                  )}
                >
                  <ArrowLeft className="mr-2 h-5 w-5" />
                </EditableLink>
                <EditableLink
                  k="home.hero.cta_secondary"
                  label="عن همم"
                  href="/about"
                  className={cn(
                    buttonVariants({ size: "lg", variant: "outline" }),
                    "rounded-full border-2 border-secondary text-secondary hover:bg-white hover:text-primary hover:border-primary shadow-[4px_4px_1px_-1px_#808080] font-bold px-8 py-6 text-lg",
                  )}
                />
              </div>
            </div>
          </div>
        </section>
      )}
    </EditableImage>
  );
}
