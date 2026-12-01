
import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, Search, ArrowRight } from "lucide-react";

import Sidebar from "../components/Sidebar";
import lifeniceLogo from "../assets/LifeNice.jpeg";

// Product categories
const categories = [
  "All Products",
  "SPC Flooring",
  "Wall Panels",
  "Marble Sheets",
  "Vanities",
  "Toilets",
  "Sinks",
  "Wainscoting",
  "Bathroom Organizers",
  "Piano Showers",
];

// Sample products
const products = [
  {
    id: 1,
    name: "Luxury SPC Flooring",
    category: "SPC Flooring",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800",
  },
  {
    id: 2,
    name: "Modern Wall Panels",
    category: "Wall Panels",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800",
  },
  {
    id: 3,
    name: "Elegant Marble Sheets",
    category: "Marble Sheets",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
  },
  {
    id: 4,
    name: "Modern Bathroom Vanity",
    category: "Vanities",
    image:
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=800",
  },
  {
    id: 5,
    name: "Premium Ceramic Toilet",
    category: "Toilets",
    image:
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800",
  },
  {
    id: 6,
    name: "Contemporary Bathroom Sink",
    category: "Sinks",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800",
  },
  {
    id: 7,
    name: "Decorative Wainscoting",
    category: "Wainscoting",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
  },
  {
    id: 8,
    name: "Bathroom Storage Organizer",
    category: "Bathroom Organizers",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800",
  },
  {
    id: 9,
    name: "Luxury Piano Shower",
    category: "Piano Showers",
    image:
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=800",
  },
];

function Products() {
  // Sidebar state
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Selected category
  const [activeCategory, setActiveCategory] =
    useState("All Products");

  // Search input
  const [searchTerm, setSearchTerm] = useState("");

  // Filter products
  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      activeCategory === "All Products" ||
      product.category === activeCategory;

    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-gray-800">

      {/* Sidebar */}
      <Sidebar
        isOpen={isSidebarOpen}
        closeSidebar={() => setIsSidebarOpen(false)}
      />

      {/* Navbar */}
      <header className="sticky top-0 z-30 border-b border-white/50 bg-[#F3E8DC] shadow-md">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6">

          {/* Menu button */}
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="rounded-lg p-2 text-[#174A8B] transition hover:bg-white/60"
            aria-label="Open menu"
          >
            <Menu size={28} />
          </button>

          {/* Logo */}
          <Link to="/home">
            <img
              src={lifeniceLogo}
              alt="LifeNice Interiors and Sanitary"
              className="h-16 w-auto object-contain sm:h-20"
            />
          </Link>

          {/* Navigation links */}
          <div className="flex items-center gap-2 sm:gap-4">

            <div className="hidden items-center gap-5 md:flex">
              <Link
                to="/home"
                className="font-medium text-gray-700 transition hover:text-[#701F32]"
              >
                Home
              </Link>

              <Link
                to="/contact"
                className="font-medium text-gray-700 transition hover:text-[#701F32]"
              >
                Contact
              </Link>

              <Link
                to="/login"
                className="font-medium text-gray-700 transition hover:text-[#701F32]"
              >
                Login
              </Link>
            </div>

            <Link
              to="/products"
              className="rounded-full bg-[#701F32] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#541626] sm:px-5"
            >
              Shop Now
            </Link>
          </div>
        </nav>
      </header>

      {/* Main content */}
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">

        {/* Page heading */}
        <section className="mb-10 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#B58B45]">
            Explore LifeNice
          </p>

          <h1 className="mb-4 font-serif text-3xl font-bold text-[#174A8B] sm:text-5xl">
            Discover Our Products
          </h1>

          <p className="mx-auto max-w-2xl text-sm leading-7 text-gray-600 sm:text-base">
            Explore our collection of quality interior and
            sanitary products, carefully selected to help you
            create beautiful and comfortable spaces.
          </p>
        </section>

        {/* Search bar */}
        <section className="mx-auto mb-10 max-w-xl">
          <div className="flex items-center gap-3 rounded-full border border-[#E5D7C8] bg-white px-5 py-3 shadow-sm transition focus-within:border-[#174A8B] focus-within:shadow-md">

            <Search size={21} className="text-gray-400" />

            <input
              type="text"
              placeholder="Search for products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-transparent text-sm outline-none placeholder:text-gray-400"
            />
          </div>
        </section>

        {/* Category filters */}
        <section className="mb-12">
          <div className="flex gap-3 overflow-x-auto pb-4">

            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition duration-300 ${
                  activeCategory === category
                    ? "bg-[#174A8B] text-white shadow-md"
                    : "border border-[#E5D7C8] bg-white text-gray-600 hover:border-[#174A8B] hover:text-[#174A8B]"
                }`}
              >
                {category}
              </button>
            ))}

          </div>
        </section>

        {/* Product section heading */}
        <section className="mb-7 flex items-center justify-between">
          <div>
            <h2 className="font-serif text-2xl font-bold text-[#174A8B]">
              Our Collection
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Find the perfect additions to your space.
            </p>
          </div>

          <span className="text-sm text-gray-500">
            {filteredProducts.length} products
          </span>
        </section>

        {/* Product cards */}
        <section className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">

          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div
                key={product.id}
                className="group overflow-hidden rounded-2xl border border-[#EDE4DA] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >

                {/* Product image */}
                <div className="relative h-64 overflow-hidden bg-[#F3E8DC]">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />

                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[#174A8B]">
                    {product.category}
                  </span>
                </div>

                {/* Product information */}
                <div className="p-5">

                  <h3 className="mb-2 text-lg font-semibold text-gray-800">
                    {product.name}
                  </h3>

                  <p className="mb-5 text-sm text-gray-500">
                    Contact us for product details and pricing.
                  </p>

                  <Link
                    to={`/product-details/${product.id}`}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#174A8B] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#123966]"
                  >
                    View Details
                    <ArrowRight size={17} />
                  </Link>

                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-16 text-center">
              <Search
                size={38}
                className="mx-auto mb-4 text-gray-400"
              />

              <h3 className="mb-2 text-xl font-semibold text-[#174A8B]">
                No products found
              </h3>

              <p className="text-sm text-gray-500">
                Try another search term or select a different category.
              </p>

              <button
                onClick={() => {
                  setSearchTerm("");
                  setActiveCategory("All Products");
                }}
                className="mt-5 rounded-full bg-[#701F32] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#541626]"
              >
                Clear Filters
              </button>
            </div>
          )}

        </section>

      </main>

      {/* Footer */}
      <footer className="mt-16 bg-[#174A8B] px-4 py-10 text-center text-white">

        <h2 className="mb-2 font-serif text-2xl font-bold">
          LifeNice Interiors and Sanitary
        </h2>

        <p className="mb-4 text-sm text-white/80">
          Thoughtful spaces. Beautiful living.
        </p>

        <p className="text-xs text-white/60">
          © {new Date().getFullYear()} LifeNice Interiors and Sanitary.
          All rights reserved.
        </p>

      </footer>

    </div>
  );
}

export default Products;
