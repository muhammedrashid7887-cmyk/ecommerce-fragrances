import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { adminLogout } from "../../redux/Slices/authSlice";

import {
  LayoutDashboard,
  Package,
  Users,
  ShoppingBag,
  LogOut,
  X,
} from "lucide-react";

function Sidebar({ isOpen, setIsOpen }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Admin Logout
  const handleLogout = () => {
    dispatch(adminLogout());
    localStorage.removeItem("admin");
    setIsOpen(false);
    navigate("/", { replace: true });
  };

  const menuItems = [
    {
      name: "Dashboard",
      path: "/admin",
      icon: LayoutDashboard,
      end: true,
    },
    {
      name: "Products",
      path: "/admin/products",
      icon: Package,
    },
    {
      name: "Users",
      path: "/admin/users",
      icon: Users,
    },
    {
      name: "Orders",
      path: "/admin/orders",
      icon: ShoppingBag,
    },
  ];

  return (
    <>
      {/* Mobile Background Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50
          w-64 h-screen bg-[#30251F] text-white
          flex flex-col shrink-0
          transition-transform duration-300
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0`}
      >
        {/* Brand */}
        <div className="px-7 py-8 border-b border-[#59483C] relative">
          <h1 className="font-serif text-2xl tracking-[4px]">
            AURÉLIA
          </h1>

          <p className="text-[10px] tracking-[3px] text-[#C9AD8C] mt-2">
            ADMIN PANEL
          </p>

          {/* Mobile Close Button */}
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="absolute right-4 top-5 text-[#C8B9AA] hover:text-white lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={22} />
          </button>
        </div>

        {/* Navigation */}
        <div className="flex-1 px-4 py-8 overflow-y-auto">
          <p className="px-4 mb-5 text-[10px] tracking-[2px] text-[#A89584]">
            MANAGEMENT
          </p>

          <div className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  end={item.end}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 transition ${
                      isActive
                        ? "bg-[#59483C] text-white"
                        : "text-[#C8B9AA] hover:bg-[#59483C] hover:text-white"
                    }`
                  }
                >
                  <Icon size={18} />

                  <span className="text-sm">
                    {item.name}
                  </span>
                </NavLink>
              );
            })}
          </div>
        </div>

        {/* Bottom - Logout */}
        <div className="border-t border-[#59483C] px-4 py-5">
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-[#C8B9AA] hover:bg-[#59483C] hover:text-white transition"
          >
            <LogOut size={18} />
            <span className="text-sm">Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;