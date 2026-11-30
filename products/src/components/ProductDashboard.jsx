import { useState, useEffect } from "react";
import {
  Leaf,
  ShoppingBag,
  Layers,
  Package,
  Sparkles,
} from "lucide-react";

import ProductCard from "./ProductCard";
import SearchBar from "./SearchBar";
import CategoryFilter from "./CategoryFilter";
import Loading from "./Loading";
import ErrorMessage from "./ErrorMessage";
import RefreshButton from "./RefreshButton";
import Pagination from "./Pagination";

export default function ProductDashboard() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 8;

  // Fetch Products
  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "https://dummyjson.com/products?limit=100"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch products");
      }

      const data = await response.json();

      setProducts(data.products || []);
      setCurrentPage(1);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Get Categories
  const categories = [
    ...new Set(products.map((item) => item.category)),
  ];

  // Search and Category Filter
  const filteredProducts = products.filter((product) => {
    const searchMatch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const categoryMatch =
      category === "all" || product.category === category;

    return searchMatch && categoryMatch;
  });

  // Pagination Calculation
  const totalPages = Math.ceil(
    filteredProducts.length / productsPerPage
  );

  const indexOfLastProduct = currentPage * productsPerPage;

  const indexOfFirstProduct =
    indexOfLastProduct - productsPerPage;

  const currentProducts = filteredProducts.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  );

  // Search Handler
  const handleSearch = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  // Category Handler
  const handleCategory = (value) => {
    setCategory(value);
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-[#F7F8EF]">

      {/* Header */}
      <header className="bg-[#174D35] text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-8">

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">

            <div>
              <div className="flex items-center gap-2 text-[#D4E8B8]">
                <Leaf size={19} />
                <p className="text-sm font-semibold tracking-widest">
                  GREENMART COLLECTION
                </p>
              </div>

              <h1 className="text-3xl md:text-4xl font-bold mt-3">
                Product Dashboard
              </h1>

              <p className="text-green-100 mt-2">
                Discover quality products for everyday living.
              </p>
            </div>

            <RefreshButton
              onRefresh={fetchProducts}
              loading={loading}
            />

          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-10">

        {/* Welcome Section */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-[#39734E]">
            <Sparkles size={20} />
            <span className="font-semibold text-sm">
              YOUR SHOPPING SPACE
            </span>
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-[#174D35] mt-2">
            Explore Our Products
          </h2>

          <p className="text-gray-500 mt-2">
            Find your favourite products from our collection.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-9">

          <div className="bg-white p-6 rounded-2xl border border-[#E4EAD9] shadow-sm">
            <div className="flex justify-between items-center">
              <p className="text-gray-500 text-sm font-medium">
                Total Products
              </p>

              <div className="bg-[#E5F1E5] p-3 rounded-xl">
                <ShoppingBag className="text-[#267348]" size={22} />
              </div>
            </div>

            <h2 className="text-3xl font-bold text-[#174D35] mt-3">
              {products.length}
            </h2>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#E4EAD9] shadow-sm">
            <div className="flex justify-between items-center">
              <p className="text-gray-500 text-sm font-medium">
                Categories
              </p>

              <div className="bg-[#F0F1D9] p-3 rounded-xl">
                <Layers className="text-[#7A843B]" size={22} />
              </div>
            </div>

            <h2 className="text-3xl font-bold text-[#7A843B] mt-3">
              {categories.length}
            </h2>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#E4EAD9] shadow-sm">
            <div className="flex justify-between items-center">
              <p className="text-gray-500 text-sm font-medium">
                Showing Products
              </p>

              <div className="bg-[#E5F1E5] p-3 rounded-xl">
                <Package className="text-[#267348]" size={22} />
              </div>
            </div>

            <h2 className="text-3xl font-bold text-[#267348] mt-3">
              {filteredProducts.length}
            </h2>
          </div>

        </div>

        {/* Search and Filter */}
        <div className="bg-white p-5 rounded-2xl border border-[#E4EAD9] shadow-sm mb-9">

          <h3 className="text-lg font-bold text-[#174D35] mb-4">
            Find Your Product
          </h3>

          <div className="flex flex-col md:flex-row gap-4">

            <SearchBar
              search={search}
              setSearch={handleSearch}
            />

            <CategoryFilter
              categories={categories}
              category={category}
              setCategory={handleCategory}
            />

          </div>
        </div>

        {/* Loading */}
        {loading && <Loading />}

        {/* Error */}
        {!loading && error && (
          <ErrorMessage
            error={error}
            onRetry={fetchProducts}
          />
        )}

        {/* Products */}
        {!loading && !error && (
          <>

            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-6">

              <div>
                <h2 className="text-2xl font-bold text-[#174D35]">
                  All Products
                </h2>

                <p className="text-gray-500 text-sm mt-1">
                  Browse our latest collection
                </p>
              </div>

              <span className="bg-[#E5F1E5] text-[#267348] px-4 py-2 rounded-full text-sm font-semibold w-fit">
                {filteredProducts.length} Products Found
              </span>

            </div>

            {filteredProducts.length > 0 ? (
              <>

                {/* Product Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

                  {currentProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                    />
                  ))}

                </div>

                {/* Pagination */}
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  setCurrentPage={setCurrentPage}
                />

                {/* Page Information */}
                <p className="text-center text-sm text-gray-500 mt-4">
                  Page {currentPage} of {totalPages}
                </p>

              </>
            ) : (

              <div className="bg-white p-12 rounded-2xl border border-[#E4EAD9] text-center">

                <Package
                  size={45}
                  className="mx-auto text-[#7A843B]"
                />

                <h2 className="text-xl font-bold text-[#174D35] mt-4">
                  No Products Found
                </h2>

                <p className="text-gray-500 mt-2">
                  Try another search or select a different category.
                </p>

                <button
                  onClick={() => {
                    setSearch("");
                    setCategory("all");
                    setCurrentPage(1);
                  }}
                  className="mt-5 bg-[#267348] hover:bg-[#174D35] text-white px-6 py-2 rounded-lg transition"
                >
                  Clear Filters
                </button>

              </div>

            )}

          </>
        )}

      </main>

      {/* Footer */}
      <footer className="bg-[#174D35] text-green-100 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-sm">
            © 2026 GreenMart. Discover products, enjoy shopping.
          </p>
        </div>
      </footer>

    </div>
  );
}