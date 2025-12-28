"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Award, ChevronLeft, ChevronRight, X } from "lucide-react";

import { getLocalizedContent } from "@/lib/utils";

interface ImageCardProps {
  image: string[];
  className?: string;
  campDate?: Date;
  achievements: any[];
}

export default function AnnualCard({
  image,
  className,
  campDate,
  achievements,
}: ImageCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const formattedDate = campDate?.toLocaleDateString("ar-EG-u-nu-latn", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const hasMultipleImages = image.length > 1;

  const handlePreviousImage = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? image.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    setCurrentImageIndex((prev) => (prev === image.length - 1 ? 0 : prev + 1));
  };

  const handleThumbnailClick = (index: number) => {
    setCurrentImageIndex(index);
  };
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        style={{ flex: 0.5 }}
      >
        <Card className={cn("overflow-hidden pt-0 h-full ", className)}>
          <div
            className="relative aspect-square w-full cursor-pointer overflow-hidden bg-muted"
            onClick={() => setIsModalOpen(true)}
          >
            <Image
              src={image[0] || "/placeholder.svg"}
              alt={"شهادة الانجازات"}
              fill
              className="object-cover transition-transform hover:scale-105"
            />
          </div>
          <div className="px-6 md:px-8">
            <div className="flex items-center gap-2 mb-4">
              <Award className="h-5 w-5 text-primary" />
              <h3 className="text-xl font-semibold">الانجازات</h3>
            </div>
            <ul className="space-y-3">
              {achievements.map((achievement, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-muted-foreground"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                  <span className="text-sm leading-relaxed">
                    {getLocalizedContent(achievement)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Card>
      </motion.div>
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-4xl p-0 overflow-hidden">
          <DialogTitle className="sr-only">الانجازات</DialogTitle>
          <div className="relative">
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-2 top-2 z-10 rounded-full bg-background/80 backdrop-blur-sm"
              onClick={() => setIsModalOpen(false)}
            >
              <X className="h-4 w-4" />
              <span className="sr-only">اغلاق</span>
            </Button>

            <div className="relative aspect-video bg-muted">
              <Image
                src={image[currentImageIndex] || "/placeholder.svg"}
                alt={`Annual Image ${currentImageIndex + 1}`}
                fill
                className="object-contain"
              />

              {hasMultipleImages && (
                <>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-background/80 backdrop-blur-sm"
                    onClick={handlePreviousImage}
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span className="sr-only">الصورة السابقة</span>
                  </Button>

                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-background/80 backdrop-blur-sm"
                    onClick={handleNextImage}
                  >
                    <ChevronRight className="h-4 w-4" />
                    <span className="sr-only">الصورة التالية</span>
                  </Button>

                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-background/80 px-3 py-1 text-sm backdrop-blur-sm">
                    {currentImageIndex + 1} / {image.length}
                  </div>
                </>
              )}
            </div>

            {hasMultipleImages && (
              <div className="flex gap-2 p-4 w-fit flex-wrap justify-start mx-auto">
                {image.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => handleThumbnailClick(index)}
                    className={cn(
                      "relative h-20 w-20 shrink-0 overflow-hidden rounded-md border-2 transition-all",
                      currentImageIndex === index
                        ? "border-primary"
                        : "border-transparent opacity-60 hover:opacity-100"
                    )}
                  >
                    <Image
                      src={image || "/placeholder.svg"}
                      alt={`thumbnail ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
            <div className="p-6 md:p-8">
              <div className="flex items-center gap-2 mb-4">
                <Award className="h-5 w-5 text-primary" />
                <h3 className="text-xl font-semibold">الانجازات</h3>
              </div>
              <ul className="space-y-3">
                {achievements.map((achievement, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-muted-foreground"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                    <span className="text-sm leading-relaxed">
                      {getLocalizedContent(achievement)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
