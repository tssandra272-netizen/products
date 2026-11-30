import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination({
  currentPage,
  totalPages,
  setCurrentPage,
}) {
  if (totalPages <= 1) return null;

  const pages = Array.from(
    { length: totalPages },
    (_, index) => index + 1
  );

  return (
    <div className="flex flex-wrap justify-center items-center gap-2 mt-10">

      {/* Previous Button */}
      <button
        onClick={() => setCurrentPage((prev) => prev - 1)}
        disabled={currentPage === 1}
        className="flex items-center gap-1 px-4 py-2 rounded-lg border border-[#DCE8D5] text-[#267348] hover:bg-[#E5F1E5] disabled:opacity-40 disabled:cursor-not-allowed transition"
      >
        <ChevronLeft size={18} />
        Previous
      </button>

      {/* Page Numbers */}
      {pages.map((page) => (
        <button
          key={page}
          onClick={() => setCurrentPage(page)}
          className={`w-10 h-10 rounded-lg font-semibold transition ${
            currentPage === page
              ? "bg-[#267348] text-white shadow-md"
              : "bg-white border border-[#DCE8D5] text-[#267348] hover:bg-[#E5F1E5]"
          }`}
        >
          {page}
        </button>
      ))}

      {/* Next Button */}
      <button
        onClick={() => setCurrentPage((prev) => prev + 1)}
        disabled={currentPage === totalPages}
        className="flex items-center gap-1 px-4 py-2 rounded-lg border border-[#DCE8D5] text-[#267348] hover:bg-[#E5F1E5] disabled:opacity-40 disabled:cursor-not-allowed transition"
      >
        Next
        <ChevronRight size={18} />
      </button>

    </div>
  );
}