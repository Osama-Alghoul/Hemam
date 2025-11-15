import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { FloatingRegisterButton } from '@/components/floating-register-button'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import Link from 'next/link'
import { ArrowLeft, Users, Target, Award, TrendingUp, Mail, Phone } from 'lucide-react'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <FloatingRegisterButton />

      {/* Hero Section */}
      <section className="relative min-h-[600px] flex items-center justify-center bg-gradient-to-br from-accent via-secondary to-primary text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('/abstract-flowing-pattern.png')] opacity-10 mix-blend-overlay" />
        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">
              جيل يسمو وأحلام تشرق
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-balance leading-relaxed opacity-95">
              نحن في همم نؤمن بقدرة الشباب على صنع التغيير وبناء المستقبل
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/camps">
                <Button
                  size="lg"
                  className="rounded-full bg-white text-primary hover:bg-white/90 font-bold px-8 py-6 text-lg"
                >
                  سجّل في المخيمات
                  <ArrowLeft className="mr-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/programs">
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full border-2 border-white text-white hover:bg-white hover:text-primary font-bold px-8 py-6 text-lg"
                >
                  تعرّف على برامجنا
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Intro Video Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-4">تعرف على همم</h2>
            <p className="text-center text-muted-foreground mb-8 text-lg">
              شاهد رحلتنا في بناء جيل واعٍ ومتميز
            </p>
            <div className="aspect-video bg-card rounded-3xl shadow-lg overflow-hidden">
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-accent/20 to-primary/20">
                <p className="text-muted-foreground">فيديو تعريفي</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Goals Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">أهداف المركز</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Target,
                title: 'بناء القدرات',
                description: 'تطوير مهارات الشباب وقدراتهم في مختلف المجالات',
              },
              {
                icon: Users,
                title: 'التنمية المجتمعية',
                description: 'المساهمة في بناء مجتمع واعٍ ومتطور',
              },
              {
                icon: Award,
                title: 'التميز والإبداع',
                description: 'تشجيع الإبداع والابتكار لدى الشباب',
              },
            ].map((goal, index) => (
              <Card key={index} className="border-2 hover:border-primary transition-colors rounded-3xl">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center">
                    <goal.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{goal.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{goal.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">إنجازاتنا</h2>
            <Link href="/achievements">
              <Button variant="link" className="text-primary">
                عرض جميع الإنجازات
                <ArrowLeft className="mr-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '15+', label: 'برنامج سنوي' },
              { value: '500+', label: 'مشارك' },
              { value: '50+', label: 'مدرب معتمد' },
              { value: '20+', label: 'شريك استراتيجي' },
            ].map((stat, index) => (
              <Card key={index} className="rounded-3xl">
                <CardContent className="p-8 text-center">
                  <TrendingUp className="h-8 w-8 mx-auto mb-3 text-primary" />
                  <h3 className="text-4xl font-bold text-primary mb-2">{stat.value}</h3>
                  <p className="text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Slider */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">مشاريعنا</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'مشروع روافد المجد', image: '/youth-training.jpg' },
              { title: 'مشروع نماء', image: '/education-program.png' },
              { title: 'أكاديمية صفوة', image: '/leadership-academy.jpg' },
            ].map((project, index) => (
              <Card key={index} className="overflow-hidden rounded-3xl group cursor-pointer hover:shadow-xl transition-shadow">
                <div className="aspect-[4/3] bg-gradient-to-br from-accent/20 to-primary/20 overflow-hidden">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold">{project.title}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Trainers Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">مدربونا</h2>
          <div className="relative">
            <div className="overflow-x-auto pb-4 scrollbar-hide">
              <div className="flex gap-6 min-w-max px-4">
                {[
                  { name: 'محمد العتيبي', title: 'مدرب قيادة وتطوير' },
                  { name: 'فاطمة الدوسري', title: 'مدربة تنمية بشرية' },
                  { name: 'عبدالله الشمري', title: 'مدرب إبداع وابتكار' },
                  { name: 'نورة الغامدي', title: 'مدربة مهارات حياتية' },
                  { name: 'خالد القحطاني', title: 'مدرب ريادة أعمال' },
                  { name: 'سارة المطيري', title: 'مدربة تطوير ذات' },
                  { name: 'عمر السبيعي', title: 'مدرب تخطيط استراتيجي' },
                  { name: 'هند الحربي', title: 'مدربة مهارات اتصال' },
                  { name: 'يوسف العمري', title: 'مدرب تفكير إبداعي' },
                  { name: 'لينا البقمي', title: 'مدربة تنمية مهارات' },
                ].map((trainer, index) => (
                  <Card key={index} className="overflow-hidden rounded-3xl flex-shrink-0 w-[200px]">
                    <div className="aspect-square bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center">
                      <div className="w-20 h-20 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center text-white text-3xl font-bold">
                        {trainer.name.charAt(0)}
                      </div>
                    </div>
                    <CardContent className="p-4 text-center">
                      <h3 className="font-bold text-pretty">{trainer.name}</h3>
                      <p className="text-sm text-muted-foreground text-pretty">{trainer.title}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">شركاؤنا</h2>
          <div className="relative overflow-hidden">
            <div className="flex gap-8 animate-scroll">
              {[...Array(2)].map((_, setIndex) => (
                <div key={setIndex} className="flex gap-8 flex-shrink-0">
                  {[
                    'وزارة التعليم',
                    'وزارة الرياضة',
                    'هيئة الترفيه',
                    'الجمعية الخيرية',
                    'مؤسسة التنمية',
                    'شركة الابتكار',
                    'مركز التدريب',
                    'أكاديمية المستقبل',
                    'معهد القيادة',
                    'منصة التطوير',
                  ].map((partner, index) => (
                    <div
                      key={index}
                      className="w-[200px] aspect-square bg-muted rounded-3xl flex items-center justify-center flex-shrink-0 p-6"
                    >
                      <p className="text-center font-bold text-muted-foreground text-pretty">
                        {partner}
                      </p>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-4">تواصل معنا</h2>
            <p className="text-center text-muted-foreground mb-8 text-lg">
              نسعد بتواصلك معنا للإجابة على استفساراتك
            </p>
            <Card className="rounded-3xl">
              <CardContent className="p-8">
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">الاسم</label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                        placeholder="اسمك الكامل"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">البريد الإلكتروني</label>
                      <input
                        type="email"
                        className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                        placeholder="email@example.com"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">رقم الجوال</label>
                    <input
                      type="tel"
                      className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                      placeholder="+966 50 123 4567"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">الرسالة</label>
                    <textarea
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                      placeholder="اكتب رسالتك هنا..."
                    />
                  </div>
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full rounded-full bg-gradient-to-r from-secondary to-primary text-white font-bold"
                  >
                    إرسال
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Contact Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              <Card className="rounded-3xl">
                <CardContent className="p-6 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center">
                    <Phone className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">اتصل بنا</p>
                    <p className="font-bold">+966 50 123 4567</p>
                  </div>
                </CardContent>
              </Card>
              <Card className="rounded-3xl">
                <CardContent className="p-6 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center">
                    <Mail className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">راسلنا</p>
                    <p className="font-bold">info@himam.org</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Donation Form */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <Card className="rounded-3xl bg-gradient-to-br from-accent/10 to-primary/10 border-2 border-primary/20">
              <CardContent className="p-8 text-center">
                <h2 className="text-3xl font-bold mb-4">ساهم في دعم برامجنا</h2>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  تبرعك يساهم في بناء جيل واعٍ ومتميز
                </p>
                <Link href="/donate">
                  <Button
                    size="lg"
                    className="rounded-full bg-gradient-to-r from-secondary to-primary text-white font-bold px-8"
                  >
                    تبرع الآن
                    <ArrowLeft className="mr-2 h-5 w-5" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
