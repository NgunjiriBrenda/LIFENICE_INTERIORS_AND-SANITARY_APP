
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import lifeniceLogo from "../assets/LifeNice.jpeg";
import { Menu } from "lucide-react";
import Sidebar from "../components/Sidebar";

// Product Categories
const categories = [
  {
    name: "SPC Flooring",
    description: "Beautiful floors for modern living",
    image:
      "https://images.unsplash.com/photo-1655457397686-4dd23e78a918?w=400&auto=format&fit=crop&q=60",
  },
  {
    name: "Wall Panels",
    description: "Stylish panels for beautiful interiors",
    image:
      "https://images.unsplash.com/photo-1701422522371-d2cc964a708e?w=500&auto=format&fit=crop&q=60",
  },
  {
    name: "Marble Sheets",
    description: "Lightweight decorative panels",
    image:
      "https://images.unsplash.com/photo-1780118131594-cd122dbc157b?w=500&auto=format&fit=crop&q=60",
  },
  {
    name: "Vanities",
    description: "Elegant bathroom vanities",
    image:
      "https://images.unsplash.com/photo-1763485957127-5645e9348426?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    name: "Toilets",
    description: "Modern toilet designs",
    image:
      "https://images.unsplash.com/photo-1656646523723-b660b32dbaaf?w=500&auto=format&fit=crop&q=60",
  },
  {
    name: "Sinks",
    description: "Stylish sinks for every bathroom",
    image:
      "https://images.unsplash.com/photo-1542855368-ca6ea825bca2?w=500&auto=format&fit=crop&q=60",
  },
  {
    name: "Wainscoting",
    description: "Classic decorative wall panels",
    image:
      "https://i.pinimg.com/736x/fc/2b/50/fc2b502cf471f590428bbef2265e4967.jpg",
  },
  {
    name: "Bathroom Organizers",
    description: "Beautiful bathroom accessories",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNulIuG2N1HHq-j4g81RNMUUJNoRFMdREKWONBMQsZ7w&s",
  },
  {
    name: "Piano showers",
    description: "Elegant showers with a piano design",
    image:
      "https://tungsten.co.ke/wp-content/uploads/2025/05/piano-shower-7.jpg",
  },
];

// Improve image resolution for popup
const bigImage = (url) =>
  url.startsWith("http") ? url.replace(/w=\d+/, "w=1200") : url;

export default function Landing() {
  const [selected, setSelected] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Close popup with Escape key
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setSelected(null);
        setIsSidebarOpen(false);
      }
    };

    window.addEventListener("keydown", onKey);

    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Stop page scrolling behind popup
  useEffect(() => {
    document.body.style.overflow = selected ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [selected]);

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">

      {/* Customer Sidebar */}
      <Sidebar
        isOpen={isSidebarOpen}
        closeSidebar={() => setIsSidebarOpen(false)}
      />

      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-white/50 bg-[#F3E8DC] shadow-md">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6">

          {/* Menu Button */}
          <button
            onClick={() => setIsSidebarOpen(true)}
            aria-label="Open menu"
            className="rounded-lg p-2 text-[#701F32] transition duration-300 hover:bg-white/60"
          >
            <Menu size={28} />
          </button>

          {/* Logo */}
          <Link to="/home" className="flex items-center">
            <img
              src={lifeniceLogo}
              alt="LifeNice Interiors and Sanitary logo"
              className="h-20 w-auto object-contain transition-transform duration-300 hover:scale-105"
            />
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center gap-2 sm:gap-3 md:gap-4">

            {/* Desktop Navigation */}
            <div className="hidden items-center gap-3 md:flex">

              <Link
                to="/home"
                className="group relative px-3 py-2 font-medium text-stone-700 transition-colors duration-300 hover:text-[#701F32]"
              >
                Home
                <span className="absolute bottom-0 left-3 h-0.5 w-0 bg-[#701F32] transition-all duration-300 group-hover:w-[calc(100%-24px)]" />
              </Link>

              <Link
                to="/contact"
                className="group relative px-3 py-2 font-medium text-stone-700 transition-colors duration-300 hover:text-[#701F32]"
              >
                Contact
                <span className="absolute bottom-0 left-3 h-0.5 w-0 bg-[#701F32] transition-all duration-300 group-hover:w-[calc(100%-24px)]" />
              </Link>

              <Link
                to="/login"
                className="group relative px-3 py-2 font-medium text-stone-700 transition-colors duration-300 hover:text-[#701F32]"
              >
                Login
                <span className="absolute bottom-0 left-3 h-0.5 w-0 bg-[#701F32] transition-all duration-300 group-hover:w-[calc(100%-24px)]" />
              </Link>

            </div>

            {/* Shop Now Button */}
            <Link
              to="/products"
              className="rounded-full bg-[#701F32] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-amber-900 hover:shadow-lg sm:px-5 sm:py-3 sm:text-sm"
            >
              Shop Now
            </Link>

          </div>
        </nav>
      </header>

      <main>

        {/* Hero Section */}
        <section className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 md:grid-cols-2 md:py-24">

          <div>
            <p className="mb-6 text-lg font-semibold lowercase tracking-[0.3em] text-amber-800">
              Quality Products. Beautiful Spaces.
            </p>

            <h1 className="max-w-xl text-5xl font-bold leading-tight tracking-tight md:text-7xl">
              Make your space feel like{" "}
              <span className="text-amber-800">home</span>
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-8 text-stone-600">
              Discover stylish flooring, elegant wall panels and bathroom
              essentials designed to bring your interior dreams to life.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/products"
                className="rounded-full bg-amber-900 px-7 py-4 font-semibold text-white transition hover:bg-amber-800"
              >
                Explore products
              </Link>

              <a
                href="#categories"
                className="rounded-full border border-stone-300 px-7 py-4 font-semibold transition hover:bg-stone-100"
              >
                Discover more
              </a>
            </div>

            <p className="mt-8 text-sm text-stone-500">
              Flooring · Wall panels · Bathroom essentials
            </p>
          </div>

          <div className="relative">
            <img
              src="https://plus.unsplash.com/premium_photo-1661963201626-2c69cfbe4f8a?w=800&auto=format&fit=crop&q=80"
              alt="Elegant modern living room interior"
              className="h-[360px] w-full rounded-3xl object-cover shadow-xl md:h-[520px]"
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
            />

            <div className="absolute -bottom-5 left-4 rounded-2xl bg-white p-5 shadow-lg sm:left-8">
              <p className="text-sm text-stone-500">
                Your space, your style
              </p>

              <p className="mt-1 font-bold">
                Designed for better living.
              </p>
            </div>
          </div>

        </section>

        {/* Categories Section */}
        <section id="categories" className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-6">

            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-widest text-amber-800">
                  Explore our collection
                </p>

                <h2 className="mt-3 text-3xl font-bold md:text-4xl">
                  Find your interior style
                </h2>
              </div>

              <Link
                to="/products"
                className="font-semibold text-amber-900 hover:underline"
              >
                View all products
              </Link>
            </div>

            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((category) => (
                <div
                  key={category.name}
                  className="group overflow-hidden rounded-2xl border border-stone-100 bg-stone-50 transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <button
                    type="button"
                    onClick={() => setSelected(category)}
                    aria-label={`View ${category.name} image`}
                    className="block w-full cursor-zoom-in overflow-hidden"
                  >
                    <img
                      src={category.image}
                      alt={category.name}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
                      onError={(event) => {
                        event.currentTarget.style.display = "none";
                      }}
                    />
                  </button>

                  <Link to="/products" className="block p-6">
                    <h3 className="text-xl font-bold">
                      {category.name}
                    </h3>

                    <p className="mt-2 text-stone-600">
                      {category.description}
                    </p>

                    <p className="mt-4 font-semibold text-amber-900">
                      Explore collection
                    </p>
                  </Link>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* Call to Action */}
        <section className="bg-amber-950 px-6 py-16 text-center text-white md:py-20">

          <h2 className="text-3xl font-bold md:text-4xl">
            Ready to transform your space?
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-amber-100">
            Discover interior essentials that bring comfort, style and
            personality into every room.
          </p>

          <Link
            to="/products"
            className="mt-8 inline-block rounded-full bg-white px-7 py-4 font-semibold text-amber-950 transition hover:bg-amber-100"
          >
            Start exploring
          </Link>

        </section>

      </main>

      {/* Footer */}
      <footer className="bg-stone-100 px-6 py-8 text-center text-sm text-stone-600">
        © {new Date().getFullYear()} LifeNice Interiors. All rights reserved.
      </footer>

      {/* Image Popup */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setSelected(null)}
        >
          <button
            type="button"
            onClick={() => setSelected(null)}
            aria-label="Close image"
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white text-2xl font-bold text-stone-900 hover:bg-stone-200"
          >
            ×
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="text-center"
          >
            <img
              src={bigImage(selected.image)}
              alt={selected.name}
              referrerPolicy="no-referrer"
              className="max-h-[80vh] max-w-full rounded-2xl object-contain shadow-2xl"
            />

            <p className="mt-4 text-lg font-semibold text-white">
              {selected.name}
            </p>
          </div>
        </div>
      )}

    </div>
  );
}
