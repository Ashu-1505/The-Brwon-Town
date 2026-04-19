import { getCategories } from "@/lib/sanity";
import CategorySection from "../components/CategorySection";
import Image from "next/image";
import { cormorant } from "@/lib/fonts";

export default async function Home() {
  const categories = await getCategories();

  return (
    <main>
      
      {/* Hero */}
      <section className="h-screen flex flex-col items-center justify-center bg-white" style={{ backgroundColor: "#d1b9b0" }}>

  {/* Logo */}
  <Image
  src="/logo.png"
  alt="The Brwon Town"
  width={0}
  height={0}
  sizes="800vw"
  className="w-[60vw] max-w-[700px] h-auto object-contain"
/>

  {/* Tagline */}
  <h2
  className={`
    ${cormorant.className}
    text-xl sm:text-2xl md:text-3xl 
    tracking-[0.2em] 
    text-[#40342B] 
    mt-6 
    text-center 
    italic font-bold opacity-90
  `}
>
  Why Brown?  Why Not?!
</h2>

</section>

      {/* Categories */}
      {categories.map((cat: any, index: number) => (
        <CategorySection
          key={cat._id}
          category={cat}
          index={index}
        />
      ))}
    </main>
  );
}