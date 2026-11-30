import { Package, LayoutDashboard } from "lucide-react";

export default function Navbar() {

  return (

    <nav className="bg-white border-b border-gray-200 shadow-sm">

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}

        <div className="flex items-center gap-3">

          <div className="bg-indigo-600 text-white p-2 rounded-xl">
            <Package size={24} />
          </div>

          <div>
            <h1 className="text-xl font-bold text-gray-800">
              Product<span className="text-indigo-600">Hub</span>
            </h1>

            <p className="text-xs text-gray-400">
              Product Management
            </p>
          </div>

        </div>

        {/* Navigation Links */}

        <div className="hidden md:flex items-center gap-8">

          <a
            href="/"
            className="flex items-center gap-2 text-indigo-600 font-semibold hover:text-indigo-700"
          >
            <LayoutDashboard size={18} />
            Dashboard
          </a>

          <a
            href="#products"
            className="text-gray-600 hover:text-indigo-600 transition"
          >
            Products
          </a>

          <a
            href="#categories"
            className="text-gray-600 hover:text-indigo-600 transition"
          >
            Categories
          </a>

        </div>

        {/* Profile */}

        <div className="flex items-center gap-3">

          <div className="hidden sm:block text-right">
            <p className="text-sm font-semibold text-gray-800">
              Admin
            </p>

            <p className="text-xs text-gray-400">
              Administrator
            </p>
          </div>

          <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold">
            A
          </div>

        </div>

      </div>

    </nav>

  );

}