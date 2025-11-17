import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  const InfoCardSkeleton = () => (
    <div className="p-6 bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800 mb-6 flex flex-col items-end text-right">
      <Skeleton className="w-1/4 h-6 mb-3" /> {/* Icon/Title Placeholder */}
      <Skeleton className="w-3/4 h-4 mb-2" /> {/* Main text line 1 */}
      <Skeleton className="w-1/2 h-4" /> {/* Main text line 2 */}
    </div>
  );

  return (
    <div dir="rtl">
      {/* 1. Hero Banner Skeleton */}
      <div className="bg-gray-100 dark:bg-gray-900 py-16 text-right">
        <div className="container mx-auto px-4 max-w-6xl">
          <Skeleton className="w-1/3 h-10 mb-2 mr-auto" /> {/* Title */}
          <Skeleton className="w-1/4 h-5 mr-auto" /> {/* Subtitle */}
        </div>
      </div>

      {/* 2. Breadcrumb Skeleton */}
      <div className="container mx-auto px-4 py-4 max-w-6xl text-right">
        <div className="flex justify-end space-x-2 space-x-reverse">
          <Skeleton className="w-24 h-4" />
          <Skeleton className="w-4 h-4 bg-transparent" />
          <Skeleton className="w-24 h-4" />
        </div>
      </div>

      {/* 3. Main Content Section Skeleton */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          {/* Mimics the grid-cols-1 lg:grid-cols-3 layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            
            {/* Left Column (Info) - Takes 1/3 width on large screens */}
            <div className="lg:col-span-1">
              <InfoCardSkeleton />
              <InfoCardSkeleton />
              <InfoCardSkeleton />
            </div>

            {/* Right Column (Form & Map) - Takes 2/3 width on large screens */}
            <div className="lg:col-span-2 space-y-8">
              
              {/* Contact Form Skeleton */}
              <div className="p-8 bg-white dark:bg-gray-900 rounded-3xl shadow-2xl border border-gray-100 dark:border-gray-800">
                <Skeleton className="w-1/3 h-8 mb-6 mr-auto" /> {/* Form Title */}
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <Skeleton className="w-full h-12" /> {/* Input 1 */}
                  <Skeleton className="w-full h-12" /> {/* Input 2 */}
                  <Skeleton className="w-full h-12" /> {/* Input 3 (Email) */}
                  <Skeleton className="w-full h-12" /> {/* Input 4 (Subject) */}
                </div>
                
                <Skeleton className="w-full h-32 mb-6" /> {/* Textarea */}
                
                <div className="flex justify-end">
                    <Skeleton className="w-32 h-12" /> {/* Submit Button */}
                </div>
              </div>

              {/* Map/Iframe Skeleton */}
              <Skeleton className="w-full h-60 rounded-3xl" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}