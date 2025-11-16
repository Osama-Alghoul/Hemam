export default function VideoIntro() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4">تعرف على همم</h2>
          <p className="text-center text-muted-foreground mb-8 text-lg">
            شاهد رحلتنا في بناء جيل واعٍ ومتميز
          </p>
          <div className="aspect-video bg-card rounded-3xl shadow-lg overflow-hidden">
            <iframe
              className="w-full h-full" 
              src="https://www.youtube.com/embed/26OneP-GMn8?si=Y1-uLp5OV7i50HG2"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}