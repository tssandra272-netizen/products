import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import ProductDetails from "../components/productdetails";
import Loading from "../components/Loading";

export default function DetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `https://dummyjson.com/products/${id}`
        );

        if (!response.ok) {
          throw new Error("Product not found");
        }

        const data = await response.json();
        setProduct(data);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#F7F8EF]">

        <h2 className="text-2xl font-bold text-red-600 mb-4">
          {error}
        </h2>

        <button
          onClick={() => window.location.reload()}
          className="bg-[#174D35] text-white px-6 py-3 rounded-lg"
        >
          Try Again
        </button>

        <button
          onClick={() => navigate("/productdashboard")}
          className="mt-4 text-[#174D35] underline"
        >
          Back to Products
        </button>

      </div>
    );
  }

  return (
    <ProductDetails
      product={product}
      onBack={() => navigate("/productdashboard")}
    />
  );
}