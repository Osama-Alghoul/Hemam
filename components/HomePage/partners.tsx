import Image from "next/image";

export default function Partners() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12">شركاؤنا</h2>
        <div className="relative overflow-hidden">
          <div className="flex gap-8 overflow-x-auto scrollbar-hide snap-x snap-mandatory">
            <div className="flex gap-8 shrink-0">
              {["P2", "P3", "P4", "P5", "P6", "P7", "P8", "P9", "P10"].map(
                (partner, index) => (
                  <div
                    key={index}
                    className="w-[200px] h-[200px] relative overflow-hidden rounded-3xl shrink-0 group cursor-pointer hover:shadow-xl transition-shadow snap-start"
                  >
                    <Image
                      src={`/Partners/${partner}.jpg`}
                      alt="صورة مدرب"
                      layout="fill"
                      objectFit="cover"
                      className="group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
