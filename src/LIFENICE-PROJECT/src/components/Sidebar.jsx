
import { Link, useLocation } from "react-router-dom";
import {
  X,
  Home,
  ShoppingBag,
  LayoutGrid,
  ClipboardList,
  Info,
  Phone,
} from "lucide-react";

function Sidebar({ isOpen, closeSidebar }) {
  const location = useLocation();

  const menuItems = [
    { name: "Home", path: "/home", icon: Home },
    { name: "Products", path: "/products", icon: ShoppingBag },
    { name: "Categories", path: "/categories", icon: LayoutGrid },
    { name: "My Orders", path: "/orders", icon: ClipboardList },
    { name: "About Us", path: "/about", icon: Info },
    { name: "Contact", path: "/contact", icon: Phone },
  ];

  return (
    <>
  
      <div
        onClick={closeSidebar}
        aria-hidden={!isOpen}
        className={`fixed inset-0 z-40 bg-black/40 transition-opacity duration-300 ${
          isOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible pointer-events-none"
        }`}
      />

      <aside
        aria-hidden={!isOpen}
        className={`fixed left-0 top-0 z-50 flex h-dvh w-[85vw] max-w-72 flex-col overflow-y-auto bg-[#5bb8ab] p-6 shadow-2xl transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="mb-10 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-wide text-[#174A8B]">
              LifeNice
            </h2>

            <p className="text-sm font-medium tracking-wider text-[#701F32]">
              INTERIORS
            </p>
          </div>

          <button
            onClick={closeSidebar}
            aria-label="Close menu"
            className="rounded-lg p-2 transition hover:bg-white/40"
          >
            <X size={26} className="text-[#701F32]" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="space-y-3">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <Link
                key={item.name}
                to={item.path}
                onClick={closeSidebar}
                className={`flex items-center gap-4 rounded-lg px-4 py-3 transition-all duration-300 ${
                  isActive
                    ? "bg-[#701F32] text-white shadow-md"
                    : "text-stone-800 hover:bg-[#701F32] hover:text-white hover:shadow-md"
                }`}
              >
                <Icon size={20} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="mt-auto border-t border-white/40 pt-5">
          <p className="text-sm font-medium text-stone-800">
            Beautiful Spaces. Better Living.
          </p>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
