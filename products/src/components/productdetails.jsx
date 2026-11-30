import {
  ArrowLeft,
  Star,
  ShoppingCart,
  Package,
  Truck,
  ShieldCheck,
} from "lucide-react";

export default function ProductDetails({ product, onBack }) {
  if (!product) {
    return <div className="p-10">Product not found!</div>;
  }

  return (
    <div className="min-h-screen bg-[#F7F8EF]">

      {/* Header */}
      <header className="bg-[#174D35] text-white px-6 py-5">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">GreenCart</h1>

          <button
            onClick={onBack}
            className="flex items-center gap-2 bg-white text-[#174D35] px-4 py-2 rounded-lg hover:bg-[#E5F1E5] transition"
          >
            <ArrowLeft size={18} />
            Back to Products
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">

        {/* Main Product Section */}
        <div className="grid md:grid-cols-2 gap-12 bg-white rounded-3xl shadow-sm p-6 md:p-10">

          {/* Image */}
          <div className="bg-[#F5F7ED] rounded-2xl flex items-center justify-center p-8 min-h-[350px]">
            <img
              src={product.thumbnail || product.images?.[0]}
              alt={product.title}
              className="max-h-[350px] w-full object-contain"
            />
          </div>

          {/* Details */}
          <div className="flex flex-col justify-center">

            <span className="text-[#267348] font-semibold uppercase text-sm">
              {product.category}
            </span>

            <h1 className="text-3xl md:text-4xl font-bold text-[#174D35] mt-3">
              {product.title}
            </h1>

            <p className="text-gray-500 mt-5 leading-7">
              {product.description}
            </p>

            {/* Rating */}
            <div className="flex items-center gap-2 mt-5">
              <Star
                size={20}
                className="fill-yellow-400 text-yellow-400"
              />

              <span className="font-semibold">
                {product.rating ?? "N/A"}
              </span>

              <span className="text-gray-400 text-sm">
                ({product.reviews?.length ?? 0} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3 mt-6">
              <span className="text-3xl font-bold text-[#174D35]">
                ${product.price}
              </span>

              {product.discountPercentage > 0 && (
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                  {product.discountPercentage.toFixed(1)}% OFF
                </span>
              )}
            </div>

            {/* Product Information */}
            <div className="mt-6 space-y-3 text-gray-600">

              <p>
                <strong>Brand:</strong> {product.brand || "Not specified"}
              </p>

              <p>
                <strong>Stock:</strong> {product.stock}
              </p>

              <p>
                <strong>Availability:</strong>{" "}
                {product.availabilityStatus || "Not specified"}
              </p>

              <p>
                <strong>SKU:</strong> {product.sku || "N/A"}
              </p>

              <p>
                <strong>Weight:</strong> {product.weight ?? "N/A"}
              </p>

            </div>

            {/* Add to Cart */}
            <button
              onClick={() => alert("Added to cart!")}
              className="mt-8 flex items-center justify-center gap-3 bg-[#174D35] text-white py-4 rounded-xl font-semibold hover:bg-[#267348] transition"
            >
              <ShoppingCart size={20} />
              Add to Cart
            </button>

          </div>
        </div>

        {/* Extra Information */}
        <div className="grid sm:grid-cols-3 gap-5 mt-8">

          <div className="bg-white p-6 rounded-2xl flex items-center gap-4">
            <Package className="text-[#267348]" size={30} />

            <div>
              <h3 className="font-semibold text-[#174D35]">
                Returns
              </h3>

              <p className="text-sm text-gray-500">
                {product.returnPolicy || "Information unavailable"}
              </p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl flex items-center gap-4">
            <Truck className="text-[#267348]" size={30} />

            <div>
              <h3 className="font-semibold text-[#174D35]">
                Delivery
              </h3>

              <p className="text-sm text-gray-500">
                {product.shippingInformation || "Information unavailable"}
              </p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl flex items-center gap-4">
            <ShieldCheck className="text-[#267348]" size={30} />

            <div>
              <h3 className="font-semibold text-[#174D35]">
                Warranty
              </h3>

              <p className="text-sm text-gray-500">
                {product.warrantyInformation || "Information unavailable"}
              </p>
            </div>
          </div>

        </div>

        {/* Product Description */}
        <div className="bg-white rounded-2xl p-8 mt-8">

          <h2 className="text-2xl font-bold text-[#174D35] mb-5">
            More Product Information
          </h2>

          <div className="grid sm:grid-cols-2 gap-5 text-gray-600">

            <p>
              <strong>Category:</strong> {product.category}
            </p>

            <p>
              <strong>Minimum Order:</strong>{" "}
              {product.minimumOrderQuantity ?? "N/A"}
            </p>

            <p>
              <strong>Tags:</strong>{" "}
              {product.tags?.join(", ") || "N/A"}
            </p>

            <p>
              <strong>Dimensions:</strong>{" "}
              {product.dimensions
                ? `${product.dimensions.width} × ${product.dimensions.height} × ${product.dimensions.depth} cm`
                : "N/A"}
            </p>

          </div>
        </div>

      </main>
    </div>
  );
}