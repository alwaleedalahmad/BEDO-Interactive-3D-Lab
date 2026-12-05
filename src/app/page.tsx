"use client";

import { useState } from "react";
import Link from "next/link";
import { products } from "../data/products";
import {Preloader} from "../components/Preloader"
import {
  Search,
  Cpu,
  ArrowRight,
  Layers,
  Sparkles,
} from "lucide-react";

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState("All");

  const categories = [
    "All",
    ...Array.from(new Set(products.map((p) => p.category))),
  ];

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      product.shortDescription
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      product.subCategory
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <Preloader />
      <div className="min-h-screen bg-zinc-50 text-zinc-900">
        {/* Navbar */}
        <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-zinc-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <div className="flex items-center align-middle gap-2.5">
              <Link href={"/"}>
                <img
                  src="/images/bedoLogo.png"
                  className="w-22 h-10 h-6 object-cover rounded-[5px]"
                />
              </Link>

              {/* <span className="font-bold text-xl flex justify-center gap-2  align-middle tracking-tight text-orange-500 ">
                BEDO{" "}
              </span> */}
              <span className="text-zinc-900 block justify-center align-middle font-medium text-sm">
                Innovating Education
              </span>
            </div>
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-600">
              <a
                href="#catalog"
                className="hover:text-orange-600 transition"
              >
                Interactive Catalog
              </a>
              <span className="px-3 py-1 bg-orange-50 text-orange-700 rounded-full text-xs font-semibold border border-orange-200">
                Next-Gen Product Experience
              </span>
            </nav>
          </div>
        </header>

        {/* Hero Section */}
        <section className="bg-linear-to-br from-orange-400 via-orange-500 to-orange-600 text-white py-20 px-4 border-b-4 border-orange-600">
          <div className="max-w-5xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/15 border border-orange-500/30 text-orange-300 text-sm">
              <Sparkles className="w-4 h-4 text-gray-900" />
              <span className=" text-gray-900">
                Explore Engineering Equipment with Live
                Simulation
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight tracking-tight">
              Innovating{" "}
              <span className="text-zinc-800">
                Education
              </span>{" "}
              
            </h1>
            <p className="text-zinc-100 max-w-2xl mx-auto text-lg">
              Inspect BEDO educational trainers in detail,
              explore hardware components via interactive
              hotspots, and simulate real-time operation
              right in your browser.
            </p>

            {/* Smart Search Bar */}
            <div className="max-w-2xl mx-auto pt-4">
              <div className="relative flex items-center">
                <Search className="w-5 h-5 text-zinc-400 absolute left-4" />
                <input
                  type="text"
                  placeholder="Search trainers, disciplines (Robotics, PLC, IoT, AI)..."
                  value={searchQuery}
                  onChange={(e) =>
                    setSearchQuery(e.target.value)
                  }
                  className="w-full pr-4 pl-12 py-4 rounded-xl bg-white text-zinc-900 shadow-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Catalog Section */}
        <main
          id="catalog"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16"
        >
          {/* Category Filters */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <h2 className="text-2xl font-bold flex items-center gap-2.5 text-zinc-900">
              <Layers className="w-6 h-6 text-orange-600" />
              <span>Laboratory Trainers & Simulators</span>
            </h2>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                    selectedCategory === cat
                      ? "bg-orange-600 text-white shadow-sm"
                      : "bg-white text-zinc-700 border border-zinc-200 hover:bg-zinc-100"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <Link
                href={`/products/${product.slug}`}
                key={product.id}
                className="bg-white rounded-2xl border border-zinc-200 overflow-hidden shadow-sm hover:shadow-xl hover:border-orange-300 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="relative h-56 overflow-hidden bg-zinc-100">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 bg-zinc-900/85 backdrop-blur-sm text-white text-xs px-3 py-1 rounded-full font-medium border border-zinc-700">
                      {product.category}
                    </span>
                  </div>
                  <div className="p-6">
                    <div className="text-xs text-zinc-800 font-bold uppercase tracking-wider mb-1">
                      {product.subCategory}
                    </div>
                    <h3 className="text-xl font-bold text-orange-500 mb-2">
                      {product.name}
                    </h3>
                    <p className="text-zinc-600 text-sm leading-relaxed">
                      {product.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <div
                    // href={`/products/${product.slug}`}
                    className="w-full inline-flex items-center justify-center gap-2 bg-zinc-900 hover:bg-orange-600 text-white font-medium py-3 px-4 rounded-xl transition-colors duration-200"
                  >
                    <span>Inspect & Simulate</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </main>
      </div>
    </>
  );
}
