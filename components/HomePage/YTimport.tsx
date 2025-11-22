"use client";
import { useState, useCallback } from "react";

export default function LazyYouTubeVideo({ videoId = "26OneP-GMn8" }) {
  const [isLoaded, setIsLoaded] = useState(false);

  const loadVideo = useCallback(() => {
    setIsLoaded(true);
  }, []);

  const thumbnailUrl = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

  if (isLoaded) {
    return (
      <iframe
        className="w-full h-full"
        src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
        title="YouTube video player"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      ></iframe>
    );
  }

  return (
    <div
      className="relative w-full h-full cursor-pointer bg-cover bg-center group"
      style={{ backgroundImage: `url(${thumbnailUrl})` }}
      onClick={loadVideo}
      role="button"
      aria-label={`Play video: ${videoId}`}
    >
      <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-200 flex items-center justify-center">
        <svg
          viewBox="0 0 68 48"
          width="68"
          height="48"
          fill="#f00"
          style={{
            filter: "drop-shadow(0 0 10px rgba(0,0,0,0.8))",
            transition: "transform 0.2s",
            transform: "scale(1)",
          }}
          className="group-hover:scale-110"
        >
          <path
            d="M66.52 7.74c-.78-2.93-2.49-5.41-5.64-6.07C55.79.13 34 0 34 0S12.21.13 6.12 1.67c-3.15.66-4.86 3.14-5.64 6.07C.47 13.06 0 24 0 24s.47 10.94.48 16.26c.78 2.93 2.49 5.41 5.64 6.07 6.09 1.54 27.88 1.67 27.88 1.67s21.79-.13 27.88-1.67c3.15-.66 4.86-3.14 5.64-6.07.01-5.32.48-16.26.48-16.26s-.47-10.94-.48-16.26z"
            fill="#f00"
          ></path>
          <path d="M45 24 27 14v20z" fill="#fff"></path>
        </svg>
      </div>
    </div>
  );
}
