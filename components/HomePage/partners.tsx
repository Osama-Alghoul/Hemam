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

export default async function Partners() {
  const defaultPartners = [
    { id: 2, name: "شريك 2", image_url: "/Partners/P2.jpg" },
    { id: 3, name: "شريك 3", image_url: "/Partners/P3.jpg" },
    { id: 4, name: "شريك 4", image_url: "/Partners/P4.jpg" },
    { id: 5, name: "شريك 5", image_url: "/Partners/P5.jpg" },
    { id: 6, name: "شريك 6", image_url: "/Partners/P6.jpg" },
    { id: 7, name: "شريك 7", image_url: "/Partners/P7.jpg" },
    { id: 8, name: "شريك 8", image_url: "/Partners/P8.jpg" },
    { id: 9, name: "شريك 9", image_url: "/Partners/P9.jpg" },
    { id: 10, name: "شريك 10", image_url: "/Partners/P10.jpg" },
  ];

  let displayPartners = defaultPartners;

  try {
    const res = await getPartners();
    if (res && res.data && res.data.length > 0) {
      displayPartners = res.data;
    }
  } catch (error) {
    console.error("Failed to load partners in Partners component:", error);
  }

  return (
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
            {displayPartners.map((partner) => (
              <CarouselItem
                key={partner.id}
                className="md:basis-1/4 lg:basis-1/5 basis-1/2"
              >
                <div className="relative aspect-square">
                  <Image
                    src={partner.image_url}
                    alt={partner.name || "صورة شريك"}
                    fill
                    objectFit="cover"
                    className="group-hover:scale-110 transition-transform duration-300 rounded-full"
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-2" />
          <CarouselNext className="right-2" />
        </Carousel>
      </div>
    </section>
  );
}

