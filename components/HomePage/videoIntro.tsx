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
            <div className="w-full h-full flex items-center justify-center bg-linear-to-br from-accent/20 to-primary/20">
              <p className="text-muted-foreground">فيديو تعريفي</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
