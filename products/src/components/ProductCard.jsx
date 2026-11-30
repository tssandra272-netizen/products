import { Star } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function ProductCard({ product }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/product/${product.id}`)}
      className="cursor-pointer bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition duration-300"
    >

      {/* Product Image */}
      <div className="h-52 bg-gray-50 p-5 flex items-center justify-center">
        <img
          src={product.thumbnail || product.images?.[0]}
          alt={product.title}
          className="h-full w-full object-contain"
        />
      </div>

      {/* Product Information */}
      <div className="p-5">

        <p className="text-xs uppercase tracking-wider text-[#267348] font-semibold">
          {product.category}
        </p>

        <h2 className="text-lg font-bold text-[#174D35] mt-2 line-clamp-1">
          {product.title}
        </h2>

        <p className="text-gray-500 text-sm mt-2 line-clamp-2">
          {product.description}
        </p>

        {/* Price and Rating */}
        <div className="flex justify-between items-center mt-5">

          <span className="text-xl font-bold text-[#174D35]">
            ${product.price}
          </span>

          <div className="flex items-center gap-1 text-yellow-500">
            <Star size={16} className="fill-yellow-400" />

            <span className="text-sm font-semibold text-gray-700">
              {product.rating ?? "N/A"}
            </span>
          </div>

        </div>

        <button className="w-full mt-5 bg-[#174D35] text-white py-3 rounded-xl font-semibold hover:bg-[#267348] transition">
          View Details
        </button>

      </div>
    </div>
  );
}