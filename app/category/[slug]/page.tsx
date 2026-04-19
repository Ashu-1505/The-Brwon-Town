import { getProductsByCategory } from "@/lib/sanity";
import ProductCard from "@/components/ProductCard";

export default async function CategoryPage({ params }: any) {
const resolvedParams = await params; // ✅ IMPORTANT
  const slug = resolvedParams.slug;

  console.log("Slug received:", slug);



  console.log("Slug received:", slug);

  if (!slug) {
    return <p>Invalid category</p>;
  }

  const data = await getProductsByCategory(slug);

  if (!data) return <p className="p-10">Category not found</p>;

  return (
    <div className="bg-gradient-to-b from-[#40342B] to-[#2b221c] min-h-screen">

  <main className="max-w-7xl mx-auto px-6 md:px-12 py-16">

    {/* Title */}
    <h1 className="text-4xl md:text-5xl tracking-[0.4em] text-center mb-16 text-white/90">
      {data.title.toUpperCase()}
    </h1>

    {/* Grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-10 gap-y-16">
      {data.products.map((product: any) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>

  </main>

</div>
  );
}