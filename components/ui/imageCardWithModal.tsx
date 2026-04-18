"use client";

import { Activity, useState } from "react";
import Image from "next/image";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import ModalCardDetails from "./modalCardDetails";
import Link from "next/link";

interface ImageCardProps {
  title: string;
  description?: string;
  images?: string[];
  image?: string;
  className?: string;
  target?: string;
  gender?: string;
  location?: string;
  campDate?: Date;
  id?: number;
  ShowModal?: boolean;
  linkto?: string;
  href?: string;
  showHeader?: boolean;
  rounded?: boolean;
  initialIndex?: number;
  priority?: boolean;
}

export function ImageCardWithModal({
  title,
  description,
  images = ["/plceholder.svg"],
  image = "/plceholder.svg",
  className,
  target,
  gender,
  location,
  campDate,
  id,
  ShowModal = true,
  linkto,
  href,
  showHeader = true,
  rounded = false,
  initialIndex = 0,
  priority = false,
}: ImageCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(initialIndex);
  const formattedDate = campDate?.toLocaleDateString("ar-EG-u-nu-latn", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const hasMultipleImages = images.length > 1;

  const handlePreviousImage = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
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
      >
        <Card
          className={cn(
            "overflow-hidden pt-0 h-full",
            rounded ? "rounded-full" : "",
            className,
          )}
        >
          {href ? (
            <Link
              href={href}
              className="block relative aspect-square w-full cursor-pointer overflow-hidden bg-muted"
            >
              <Image
                src={images[initialIndex] || image}
                alt={title || ""}
                fill
                priority={priority}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className={"object-cover transition-transform hover:scale-105"}
              />
            </Link>
          ) : (
            <div
              className="relative aspect-square w-full cursor-pointer overflow-hidden bg-muted"
              onClick={() => setIsModalOpen(true)}
            >
              <Image
                src={
                  image !== "/plceholder.svg"
                    ? image
                    : images[initialIndex] || images[0]
                }
                alt={title || ""}
                fill
                priority={priority}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className={"object-cover transition-transform hover:scale-105"}
              />
            </div>
          )}
          <Activity mode={showHeader ? "visible" : "hidden"}>
            <CardHeader>
              <CardTitle className="md:text-xl md:font-bold text-base">
                {title}
              </CardTitle>
              <CardDescription>
                <p>{description}</p>
                <ModalCardDetails
                  target={target}
                  gender={gender}
                  location={location}
                  formattedDate={formattedDate}
                  id={id}
                />
              </CardDescription>
            </CardHeader>
          </Activity>
          <Activity mode={linkto ? "visible" : "hidden"}>
            <CardFooter>
              <Link href={`${linkto}`}>
                <Button>المزيد</Button>
              </Link>
            </CardFooter>
          </Activity>
        </Card>
      </motion.div>
      <Activity mode={ShowModal ? "visible" : "hidden"}>
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogContent className="md:w-[70vw] max-w-4xl p-0 overflow-hidden">
            <DialogTitle className="sr-only">{title}</DialogTitle>
            <div className="relative">
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-2 top-2 z-10 rounded-full bg-background/80 backdrop-blur-sm"
                onClick={() => setIsModalOpen(false)}
              >
                <X className="h-4 w-4" />
                <span className="sr-only">Close</span>
              </Button>

              <div className="relative aspect-video bg-muted">
                <Image
                  src={images[currentImageIndex] || "/placeholder.svg"}
                  alt={`${title} - Image ${currentImageIndex + 1}`}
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
                      <span className="sr-only">Previous image</span>
                    </Button>

                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-background/80 backdrop-blur-sm"
                      onClick={handleNextImage}
                    >
                      <ChevronRight className="h-4 w-4" />
                      <span className="sr-only">Next image</span>
                    </Button>

                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-background/80 px-3 py-1 text-sm backdrop-blur-sm">
                      {currentImageIndex + 1} / {images.length}
                    </div>
                  </>
                )}
              </div>

              {hasMultipleImages && (
                <div className="flex gap-2 p-4 w-fit flex-wrap justify-start mx-auto">
                  {images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => handleThumbnailClick(index)}
                      className={cn(
                        "relative h-20 w-20 shrink-0 overflow-hidden rounded-md border-2 transition-all",
                        currentImageIndex === index
                          ? "border-primary"
                          : "border-transparent opacity-60 hover:opacity-100",
                      )}
                      aria-label={`thumbnail ${index + 1}`}
                    >
                      <Image
                        src={image || "/placeholder.svg"}
                        alt={`${title} thumbnail ${index + 1}`}
                        fill
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}

              <div className="border-t p-4">
                <h3 className="font-semibold text-lg">{title}</h3>
                <p className="text-muted-foreground text-sm mt-1">
                  {description}
                </p>
                <ModalCardDetails
                  target={target}
                  gender={gender}
                  location={location}
                  formattedDate={formattedDate}
                  id={id}
                />
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </Activity>
    </>
  );
}
