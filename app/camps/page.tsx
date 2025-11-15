import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import { MessageCircle, Calendar, Users, MapPin } from 'lucide-react'

export default function CampsPage() {
  const openCamps = [
    {
      id: 1,
      title: 'مخيم القيادة الشبابية',
      description: 'مخيم تدريبي لتطوير مهارات القيادة والتخطيط',
      date: '15-20 يناير 2025',
      location: 'الرياض',
      capacity: '50 مشارك',
      image: '/leadership-camp.jpg',
    },
    {
      id: 2,
      title: 'مخيم الإبداع والابتكار',
      description: 'مخيم لتنمية مهارات التفكير الإبداعي',
      date: '1-5 فبراير 2025',
      location: 'جدة',
      capacity: '40 مشارك',
      image: '/innovation-camp.png',
    },
  ]

  const closedCamps = [
    {
      id: 3,
      title: 'مخيم الصيف 2024',
      description: 'مخيم صيفي شامل للشباب',
      date: 'يوليو 2024',
      image: '/summer-camp-fun.png',
    },
  ]

  return (
    <>
      <Navbar />

      {/* Breadcrumb */}
      <div className="bg-muted/30 py-4">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-primary">الرئيسية</Link>
            <span>/</span>
            <span className="text-foreground">المخيمات</span>
          </div>
        </div>
      </div>

      {/* Hero */}
      <section className="py-16 bg-gradient-to-br from-accent via-secondary to-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">مخيمات همم</h1>
          <p className="text-xl text-balance max-w-2xl mx-auto opacity-95">
            مخيمات تدريبية وترفيهية متميزة للشباب
          </p>
        </div>
      </section>

      {/* Open Camps */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-12">المخيمات المفتوحة للتسجيل</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {openCamps.map((camp) => (
              <Card key={camp.id} className="overflow-hidden rounded-3xl hover:shadow-xl transition-shadow">
                <div className="aspect-[5/3] bg-gradient-to-br from-accent/20 to-primary/20 overflow-hidden">
                  <img
                    src={camp.image || "/placeholder.svg"}
                    alt={camp.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-8">
                  <Badge className="mb-3 bg-green-500 text-white">مفتوح للتسجيل</Badge>
                  <h3 className="text-2xl font-bold mb-3">{camp.title}</h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {camp.description}
                  </p>
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-3 text-muted-foreground">
                      <Calendar className="h-5 w-5 text-primary" />
                      <span>{camp.date}</span>
                    </div>
                    <div className="flex items-center gap-3 text-muted-foreground">
                      <MapPin className="h-5 w-5 text-primary" />
                      <span>{camp.location}</span>
                    </div>
                    <div className="flex items-center gap-3 text-muted-foreground">
                      <Users className="h-5 w-5 text-primary" />
                      <span>{camp.capacity}</span>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Link href={`/camps/${camp.id}`} className="flex-1">
                      <Button className="w-full rounded-full bg-gradient-to-r from-secondary to-primary text-white font-bold">
                        عرض التفاصيل
                      </Button>
                    </Link>
                    <Button
                      size="lg"
                      className="rounded-full bg-green-500 hover:bg-green-600 text-white px-6"
                    >
                      <MessageCircle className="h-5 w-5" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Closed Camps */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-12">المخيمات المغلقة</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {closedCamps.map((camp) => (
              <Card key={camp.id} className="overflow-hidden rounded-3xl opacity-75">
                <div className="aspect-[4/3] bg-gradient-to-br from-accent/20 to-primary/20 overflow-hidden relative">
                  <img
                    src={camp.image || "/placeholder.svg"}
                    alt={camp.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <Badge className="text-lg px-6 py-2 bg-red-500 text-white">
                      مغلق التسجيل
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-2">{camp.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    {camp.description}
                  </p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>{camp.date}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
