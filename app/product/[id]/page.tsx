import { getProductById } from "@/lib/sanity";
import { urlFor } from "@/lib/image";
import ImageGallery from "@/components/ImageGallery";

export default async function ProductPage({ params }: any) {
  const resolvedParams = await params;
  const data = await getProductById(resolvedParams.id);

  if (!data) return <p>Product not found</p>;

  const sizes = data.category?.sizes || [];

  return (
    <div className="bg-[#40342B] min-h-screen text-white">

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 px-6 py-16">

        {/* LEFT → Image */}
        <ImageGallery images={data.images} />

        {/* RIGHT → Info */}
        <div className="space-y-6">

          <h1 className="text-2xl md:text-3xl tracking-wide">
            {data.name}
          </h1>

          <p className="text-lg text-[#B3854B]">
            ₹{data.price}
          </p>

          {/* Sizes */}
          <div className="flex gap-3 flex-wrap">
            {sizes.map((size: string) => (
              <button
                key={size}
                className="border border-white/30 px-4 py-1 text-sm hover:bg-white hover:text-black transition"
              >
                {size}
              </button>
            ))}
          </div>
          {/* Size Chart */}
          {data.category.sizeChart && (
            <div>
              <p className="text-sm mb-2">Size Chart</p>
              <img
                src={urlFor(data.category.sizeChart).url()}
                className="w-full max-w-xs border border-white/20"
              />
            </div>
          )}

          {/* Buttons */}
          <div className="flex gap-4 pt-4">

            <a
              href="https://ig.me/m/thebrwontown"
              target="_blank"
              className="px-6 py-2 border border-white hover:bg-white hover:text-black transition text-sm"
            >
              Order via Instagram
            </a>

            <a
              href="https://wa.me/916374797220?text=Hi!%20Just%20found%20my%20shade%20%F0%9F%A4%8E%20"
              target="_blank"
              className="px-6 py-2 bg-[#B3854B] text-black hover:opacity-90 transition text-sm"
            >
              Order via WhatsApp
            </a>

          </div>

        </div>
      </div>
    </div>
  );
}