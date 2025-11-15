import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { FloatingRegisterButton } from '@/components/floating-register-button'
import { Card, CardContent } from '@/components/ui/card'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function ProgramsPage() {
  const programs = [
    {
      title: 'البرامج السنوية',
      description: 'برامج متنوعة على مدار العام لتطوير مهارات الشباب',
      items: ['روافد المجد', 'نماء', 'أكاديمية صفوة', 'مسابقة قبس'],
      image: '/annual-programs.jpg',
      href: '/programs/annual',
    },
    {
      title: 'المشاريع',
      description: 'مشاريع نوعية تستهدف شرائح مختلفة من المجتمع',
      items: ['مشاريع تعليمية', 'مشاريع تطويرية', 'مشاريع مجتمعية'],
      image: '/community-projects.jpg',
      href: '/programs/projects',
    },
    {
      title: 'المخيمات',
      description: 'مخيمات تدريبية وترفيهية للشباب',
      items: ['مخيمات صيفية', 'مخيمات شتوية', 'مخيمات تخصصية'],
      image: '/youth-camps.jpg',
      href: '/camps',
    },
  ]

  return (
    <>
      <Navbar />
      <FloatingRegisterButton />

      {/* Breadcrumb */}
      <div className="bg-muted/30 py-4">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-primary">الرئيسية</Link>
            <span>/</span>
            <span className="text-foreground">برامجنا</span>
          </div>
        </div>
      </div>

      {/* Hero */}
      <section className="py-16 bg-gradient-to-br from-accent via-secondary to-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">برامجنا</h1>
          <p className="text-xl text-balance max-w-2xl mx-auto opacity-95">
            برامج متنوعة ومتكاملة لبناء وتطوير الشباب
          </p>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <Link key={index} href={program.href}>
                <Card className="h-full hover:shadow-xl transition-shadow rounded-3xl overflow-hidden group">
                  <div className="aspect-[4/3] bg-gradient-to-br from-accent/20 to-primary/20 overflow-hidden">
                    <img
                      src={program.image || "/placeholder.svg"}
                      alt={program.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <CardContent className="p-8">
                    <h2 className="text-2xl font-bold mb-3">{program.title}</h2>
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {program.description}
                    </p>
                    <ul className="space-y-2 mb-6">
                      {program.items.map((item, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="flex items-center gap-2 text-primary font-medium group-hover:gap-3 transition-all">
                      <span>عرض التفاصيل</span>
                      <ArrowLeft className="h-4 w-4" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
