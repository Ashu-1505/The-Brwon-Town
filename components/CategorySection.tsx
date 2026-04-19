import ImageCarousel from "./ImageCarousel";
import Link from "next/link";
import { playfair } from "@/lib/fonts";

export default function CategorySection({ category, index }: any) {
  const reverse = index % 2 !== 0;

  // Assign colors dynamically
  const colors = ["#40342B", "#D9C89E", "#8B6C5C"];

  const bgColor = colors[index % colors.length];
  const isLight = bgColor === "#D9C89E";
  const textColor = isLight ? "#40342B" : "#ffffff";


  return (
    <Link href={`/category/${category.slug.current}`}>
        <section
      className="group cursor-pointer flex flex-col md:flex-row items-center transition-all duration-300"
      style={{ backgroundColor: bgColor, color: textColor }}
    >
      
      {/* Image */}
      <div className={`w-full md:w-1/2 py-12 ${reverse ? "order-2" : ""}`}>
        <ImageCarousel products={category.products} />
      </div>

      {/* Text */}
      <div className="w-full md:w-1/2 flex justify-center items-center py-16 md:h-[450px]">
<h2 className="
  ${playfair.className}
  text-3xl 
  sm:text-4xl 
  md:text-5xl 
  lg:text-6xl 
  xl:text-7xl 
  tracking-[0.15em] md:tracking-[0.25em] 
  leading-tight 
  transition-all duration-500 
  group-hover:tracking-[0.3em] 
  group-hover:scale-[1.02]
">             {category.title.toUpperCase()}
        </h2>
      </div>

    </section>
    </Link>
    
  );
}