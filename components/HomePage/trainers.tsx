import { type trainers } from "@/types/trainers";
import { ImageCardWithModal } from "../ui/imageCardWithModal";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../ui/carousel";
import { EditableText } from "@/components/editable/editable-text";

export default async function Trainers() {
  const BASE_URL = process.env.BASE_API_URL;
  let trainersData: trainers[] = [];

  try {
    const res = await fetch(`${BASE_URL}/api/v1/trainers`, {
      cache: "no-store",
    });

    if (res.ok) {
      const data: { data: trainers[] } = await res.json();
      trainersData = data.data || [];
    }
  } catch (error) {
    console.error("Error fetching trainers:", error);
  }

  if (trainersData.length === 0) {
    return null;
  }

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <EditableText k="home.trainers.title" as="h2" className="text-4xl font-bold text-center mb-12">
            مدربونا
          </EditableText>
        <div className="relative">
          <Carousel
            opts={{
              align: "start",
              direction: "rtl",
            }}
            className="relative w-full max-w-full px-12"
          >
            <CarouselContent>
              {trainersData.map((trainer, index) => (
                <CarouselItem
                  key={index}
                  className="md:basis-1/4 lg:basis-1/5 basis-1/2 "
                >
                  <ImageCardWithModal
                    title={trainer.name}
                    images={[trainer.image]}
                    description={trainer.bio}
                    showHeader={false}
                    className="p-0"
                    rounded
                  />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-2" />
            <CarouselNext className="right-2" />
          </Carousel>
        </div>
      </div>
    </section>
  );
}
