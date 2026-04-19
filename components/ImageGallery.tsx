"use client";
import { useState, useEffect } from "react";
import { urlFor } from "@/lib/image";

export default function ImageGallery({ images }: any) {
  // ✅ filter valid images
  const validImages = (images || []).filter(
    (img: any) => img && img.asset && img.asset._ref
  );

  const [index, setIndex] = useState(0);

  // ✅ reset index if images change
  useEffect(() => {
    if (index >= validImages.length) {
      setIndex(0);
    }
  }, [validImages.length]);

  // ❌ no images
  if (!validImages.length) {
    return (
      <div className="w-full h-[600px] flex items-center justify-center text-white/50">
        No images available
      </div>
    );
  }

  // ✅ safe current image
  const currentImage = validImages[index];

  if (!currentImage) {
    return null;
  }

  const next = () => {
    setIndex((prev) => (prev + 1) % validImages.length);
  };

  const prev = () => {
    setIndex((prev) =>
      (prev - 1 + validImages.length) % validImages.length
    );
  };

  return (
    <div className="relative">

      <img
        src={urlFor(currentImage).url()}
        className="w-full h-[600px] object-cover transition-all duration-500"
      />

      {/* Arrows */}
      <button
        onClick={prev}
        className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/40 px-3 py-1 text-white"
      >
        ‹
      </button>

      <button
        onClick={next}
        className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/40 px-3 py-1 text-white"
      >
        ›
      </button>

    </div>
  );
}