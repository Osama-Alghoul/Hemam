export default function HeroBanner({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <section className="py-16 bg-linear-to-br from-accent via-secondary to-primary text-white">
      <div className="container mx-auto px-4 text-center">
        <h1 className="md:text-5xl text-4xl font-bold mb-4">{title}</h1>
        <p className="md:text-xl text-lg text-balance max-w-2xl mx-auto opacity-95">
         {subtitle}
        </p>
      </div>
    </section>
  );
}