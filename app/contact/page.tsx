import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Youtube } from 'lucide-react'

export default function ContactPage() {
  return (
    <>
      <Navbar />

      {/* Breadcrumb */}
      <div className="bg-muted/30 py-4">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-primary">الرئيسية</Link>
            <span>/</span>
            <span className="text-foreground">تواصل معنا</span>
          </div>
        </div>
      </div>

      {/* Hero */}
      <section className="py-16 bg-gradient-to-br from-accent via-secondary to-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">تواصل معنا</h1>
          <p className="text-xl text-balance max-w-2xl mx-auto opacity-95">
            نسعد بتواصلك معنا في أي وقت
          </p>
        </div>
      </section>

      {/* Contact Info and Form */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Contact Info */}
            <div className="space-y-6">
              <Card className="rounded-3xl">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center mb-4">
                    <Phone className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">الهاتف</h3>
                  <p className="text-muted-foreground">+966 50 123 4567</p>
                  <p className="text-muted-foreground">+966 50 765 4321</p>
                </CardContent>
              </Card>

              <Card className="rounded-3xl">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center mb-4">
                    <Mail className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">البريد الإلكتروني</h3>
                  <p className="text-muted-foreground">info@himam.org</p>
                  <p className="text-muted-foreground">support@himam.org</p>
                </CardContent>
              </Card>

              <Card className="rounded-3xl">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center mb-4">
                    <MapPin className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">العنوان</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    الرياض، حي النرجس<br />
                    المملكة العربية السعودية
                  </p>
                </CardContent>
              </Card>

              <Card className="rounded-3xl bg-gradient-to-br from-accent/10 to-primary/10">
                <CardContent className="p-6">
                  <h3 className="font-bold text-lg mb-4">تابعنا على</h3>
                  <div className="flex gap-3">
                    <Link
                      href="#"
                      className="w-10 h-10 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center hover:opacity-80 transition-opacity"
                    >
                      <Facebook className="h-5 w-5 text-white" />
                    </Link>
                    <Link
                      href="#"
                      className="w-10 h-10 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center hover:opacity-80 transition-opacity"
                    >
                      <Twitter className="h-5 w-5 text-white" />
                    </Link>
                    <Link
                      href="#"
                      className="w-10 h-10 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center hover:opacity-80 transition-opacity"
                    >
                      <Instagram className="h-5 w-5 text-white" />
                    </Link>
                    <Link
                      href="#"
                      className="w-10 h-10 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center hover:opacity-80 transition-opacity"
                    >
                      <Youtube className="h-5 w-5 text-white" />
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="rounded-3xl">
                <CardContent className="p-8">
                  <h2 className="text-2xl font-bold mb-6">أرسل لنا رسالة</h2>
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
                        <label className="block text-sm font-medium mb-2">رقم الجوال</label>
                        <input
                          type="tel"
                          className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                          placeholder="+966 50 123 4567"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">البريد الإلكتروني</label>
                      <input
                        type="email"
                        className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                        placeholder="email@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">الموضوع</label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                        placeholder="عن ماذا تريد التحدث؟"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">الرسالة</label>
                      <textarea
                        rows={6}
                        className="w-full px-4 py-3 rounded-xl border border-input bg-background"
                        placeholder="اكتب رسالتك هنا..."
                      />
                    </div>
                    <Button
                      type="submit"
                      size="lg"
                      className="w-full rounded-full bg-gradient-to-r from-secondary to-primary text-white font-bold"
                    >
                      إرسال الرسالة
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
