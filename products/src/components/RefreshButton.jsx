import { RefreshCw } from "lucide-react";

export default function RefreshButton({ onRefresh, loading }) {

  return (

    <button
      onClick={onRefresh}
      disabled={loading}
      className="flex items-center justify-center gap-2 bg-indigo-600 text-white px-5 py-3 rounded-xl hover:bg-indigo-700 transition disabled:opacity-50"
    >

      <RefreshCw
        size={18}
        className={loading ? "animate-spin" : ""}
      />

      {loading ? "Refreshing..." : "Refresh Products"}

    </button>

  );

}