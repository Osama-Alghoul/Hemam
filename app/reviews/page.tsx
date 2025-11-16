import Breadcrumb from '@/components/ui/breadcrumb'
import HeroBanner from '@/components/ui/heroBanner'
import ReviewsGrid from '@/components/reviews/reviewsGrid'

export default function ReviewsPage() {

  return (
    <>
      <Breadcrumb item="آراء المشاركين" />
      <HeroBanner title='آراء المشاركين' subtitle='اقرأ تجارب وآراء من شاركوا في برامجنا ومخيماتنا' />
      <ReviewsGrid />
    </>
  )
}
