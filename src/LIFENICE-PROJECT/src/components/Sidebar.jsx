import {Link} from "react-router-dom";
import {X, Home, ShoppingBag, LayoutGrid, ClipboardList, Info, Phone} from "lucide-react";

function CustomerSidebar({ isOpen, closeSidebar}){ 
    const menuItems = [
        {name: "Home", path: "/home", icon: Home},
        {name: "Products", path: "/products", icon: ShoppingBag},
        {name: "Categories", path: "/categories", icon: LayoutGrid},
        {name: "My Orders", path: "/orders", icon: ClipboardList},
        {name: "About Us", path: "/about", icon: Info},
        {name: "Contact", path: "/contact", icon: Phone},


    ];

    return (  
        <>
        <div onClick={closeSidebar} className={`fixed inset-0 z-40 bg-black/40 transition-opacity duration-300 ${
            isOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}/>

            <aside className={`fixed left-0 top-0 z-50 h-full w-72 bg-[#F3E8DC] p-6 shadow-2xl transition-transform duration-300 ${isOpen ? "translate-x-0": "-translate-x-full"}`} >
                <div className="mb-10 flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-[#174A8B]">
                        LifeNice Interiors
                
                    </h2>
                <button onClick={closeSidebar}aria-label="Close menu">
                    <X size={26}
                className="text-[#701F32]" />
                </button>
                </div>

                 <nav className="space-y-3">
                    {menuItems.map((item) => {
                        const Icon = item.icon;

                    return (
                        <Link
                          key={item.name}
                          to={item.path}
                          onClick={closeSidebar}
                          className="flex items-center gap-4 rounded-lg px-4 py-3 text-stone-700 transition hover:bg-[#701F32] hover:text-white">
                            <Icon size={20} />
                            <span>{item.name}</span>
                        </Link>
                    );
                    })}
                </nav>
            </aside>
        </>


    );
}
 
export default CustomerSidebar;