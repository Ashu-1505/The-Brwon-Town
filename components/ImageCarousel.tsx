"use client";
import { useEffect, useState } from "react";
import { urlFor } from "@/lib/image";

export default function ImageCarousel({ products }: any) {
  const images = products.flatMap((p: any) =>
  (p.images || [])
    .filter((img: any) => img?.asset?._ref)
    .map((img: any) => urlFor(img).url())
    );

  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!images.length) return;

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [images]);

  if (!images.length) return null;

  return (
    <img
      src={images[index]}
      className="w-full h-[300px] sm:h-[400px] md:h-[450px] object-contain transition-all duration-500"
    />
  );
}