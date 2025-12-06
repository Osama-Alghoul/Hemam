import Image from "next/image";
import { type trainers } from "@/types/trainers";

export default async function Trainers() {
  const NEXT_URL = process.env.NEXT_PUBLIC_API;
  const res = await fetch(`${NEXT_URL}/api/guest/homepage/trainers`);
  const data : { data: trainers[] } = await res.json();

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12">مدربونا</h2>
        <div className="relative">
          <div className="overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory">
            <div className="flex gap-6 min-w-max px-4">
              {data.data.map((trainer, index) => (
                <div
                  key={index}
                  className="w-[200px] h-[200px] relative overflow-hidden rounded-3xl shrink-0 group cursor-pointer hover:shadow-xl transition-shadow snap-center"
                >
                  <Image
                    src={trainer.image}
                    alt="صورة مدرب"
                    layout="fill"
                    objectFit="cover"
                    className="group-hover:scale-110 transition-transform duration-300"
                  />
                  <p>{trainer.name}</p>
                  <p>{trainer.id}</p>
                  <p>{trainer.bio}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
