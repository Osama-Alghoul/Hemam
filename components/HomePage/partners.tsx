import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../ui/carousel";

export default function Partners() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12">شركاؤنا</h2>
        <Carousel
          opts={{
            align: "start",
            direction: "rtl",
          }}
          className="relative w-full max-w-full px-12"
        >
          <CarouselContent>
            {["P2", "P3", "P4", "P5", "P6", "P7", "P8", "P9", "P10"].map(
              (partner, index) => (
                <CarouselItem
                  key={index}
                  className="md:basis-1/4 lg:basis-1/5 basis-1/2"
                >
                  <div className="relative aspect-square">
                    <Image
                      src={`/Partners/${partner}.jpg`}
                      alt="صورة مدرب"
                      fill
                      objectFit="cover"
                      className="group-hover:scale-110 transition-transform duration-300 rounded-full"
                    />
                  </div>
                </CarouselItem>
              )
            )}
          </CarouselContent>
          <CarouselPrevious className="left-2" />
          <CarouselNext className="right-2" />
        </Carousel>
      </div>
    </section>
  );
}
