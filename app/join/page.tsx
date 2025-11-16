import Breadcrumb from '@/components/ui/breadcrumb'
import HeroBanner from '@/components/ui/heroBanner'
import JoinForm from '@/components/join/joinForm'

export default function JoinPage() {

  return (
    <>
    <Breadcrumb item="انضم كمدرب" />
    <HeroBanner title='انضم إلى فريقنا' subtitle='كن جزءاً من رحلة بناء جيل واعٍ ومتميز' />
    <JoinForm />
    </>
  )
}
