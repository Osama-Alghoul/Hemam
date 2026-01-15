import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../ui/carousel";
import { ImageCardWithModal } from "../ui/imageCardWithModal";

export default function News() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12">أخبارنا</h2>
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
                  <ImageCardWithModal
                    href={`/news/1`}
                    title="خبر من همم"
                    images={["/logo.png"]}
                  />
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
