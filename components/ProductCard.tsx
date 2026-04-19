import { urlFor } from "@/lib/image";
import Link from "next/link";

export default function ProductCard({ product }: any) {
  return (
    <Link href={`/product/${product._id}`}>
        <div className="group cursor-pointer">

      {/* Card */}
      <div className="bg-[#2b221c] p-3 rounded-md transition-all duration-500 group-hover:shadow-xl group-hover:-translate-y-1">

        {/* Image */}
        <div className="overflow-hidden rounded-sm">
          <img
            src={urlFor(product.images[0]).url()}
            className="w-full h-[420px] object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>

        {/* Info */}
        <div className="mt-4 px-1">

          <h3 className="text-sm tracking-wide text-white/90 group-hover:text-white transition">
            {product.name}
          </h3>

          <p className="text-sm text-[#B3854B] mt-1 font-medium">
            ₹{product.price}
          </p>

        </div>
      </div>

    </div>
    </Link>
    
  );
}