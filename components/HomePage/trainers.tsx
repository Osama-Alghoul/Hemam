import Image from "next/image";

export default function Trainers() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12">مدربونا</h2>
        <div className="relative">
          <div className="overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory">
            <div className="flex gap-6 min-w-max px-4">
              {[
                { src: "/trainers/T1.jpg" },
                { src: "/trainers/T2.jpg" },
                { src: "/trainers/T3.jpg" },
                { src: "/trainers/T4.jpg" },
                { src: "/trainers/T5.jpg" },
                { src: "/trainers/T6.jpg" },
                { src: "/trainers/T7.jpg" },
                { src: "/trainers/T8.jpg" },
                { src: "/trainers/T9.jpg" },
                { src: "/trainers/T10.jpg" },
                { src: "/trainers/T11.jpg" },
                { src: "/trainers/T12.jpg" },
                { src: "/trainers/T13.jpg" },
                { src: "/trainers/T15.jpg" },
                { src: "/trainers/T16.jpg" },
                { src: "/trainers/T17.jpg" },
                { src: "/trainers/T18.jpg" },
              ].map((trainer, index) => (
                <div
                  key={index}
                  className="w-[200px] h-[200px] relative overflow-hidden rounded-3xl shrink-0 group cursor-pointer hover:shadow-xl transition-shadow snap-center"
                >
                  <Image
                    src={trainer.src}
                    alt="صورة مدرب"
                    layout="fill"
                    objectFit="cover"
                    className="group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
