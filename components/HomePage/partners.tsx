import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../ui/carousel";
import { getPartners } from "@/lib/api";
import { EditableText } from "@/components/editable/editable-text";
import { CardCollection } from "@/components/editable/cards/card-collection";
import { AddCardTile, CardControls, EditOnly } from "@/components/editable/cards/card-controls";
import type { CardItem } from "@/components/editable/cards/schemas";
import { getIsAdmin } from "@/lib/page-content";

type Partner = { id: number; name: string | null; image_url: string };

/**
 * Only used when the API can't be reached. The backend imported these same
 * logos into the partners table, so normally the API returns them.
 */
const FALLBACK_PARTNERS: Partner[] = [2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => ({
  id: n,
  name: null,
  image_url: `/Partners/P${n}.jpg`,
}));

const slideClass = "md:basis-1/4 lg:basis-1/5 basis-1/2";

export default async function Partners() {
  const [res, isAdmin] = await Promise.all([
    getPartners().catch((error) => {
      console.error("Failed to load partners in Partners component:", error);
      return null;
    }),
    getIsAdmin(),
  ]);

  const loaded = Array.isArray(res?.data);
  const partners: Partner[] = loaded ? res.data : FALLBACK_PARTNERS;
  // Editing needs the real list; with the fallback, show it read-only.
  const editable = isAdmin && loaded;

  if (partners.length === 0 && !editable) return null;

  const section = (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <EditableText k="home.partners.title" as="h2" className="text-4xl font-bold text-center mb-12">
          شركاؤنا
        </EditableText>
        <Carousel
          opts={{
            align: "start",
            direction: "rtl",
          }}
          className="relative w-full max-w-full px-12"
        >
          <CarouselContent>
            {partners.map((partner) => {
              const logo = (
                <div className="relative aspect-square">
                  <Image
                    src={partner.image_url}
                    alt={partner.name || "صورة شريك"}
                    fill
                    objectFit="cover"
                    className="group-hover:scale-110 transition-transform duration-300 rounded-full"
                  />
                </div>
              );
              return (
                <CarouselItem key={partner.id} className={slideClass}>
                  {editable ? (
                    <CardControls id={partner.id} className="rounded-full">
                      {logo}
                    </CardControls>
                  ) : (
                    logo
                  )}
                </CarouselItem>
              );
            })}
            {editable && (
              <EditOnly>
                <CarouselItem className={slideClass}>
                  <AddCardTile className="aspect-square" />
                </CarouselItem>
              </EditOnly>
            )}
          </CarouselContent>
          <CarouselPrevious className="left-2" />
          <CarouselNext className="right-2" />
        </Carousel>
      </div>
    </section>
  );

  if (!editable) return section;

  const items: CardItem[] = partners.map((partner) => ({
    id: partner.id,
    values: { name: partner.name ?? "" },
    imageUrl: partner.image_url,
  }));
  return (
    <CardCollection resource="partners" items={items}>
      {partners.length === 0 ? <EditOnly>{section}</EditOnly> : section}
    </CardCollection>
  );
}
