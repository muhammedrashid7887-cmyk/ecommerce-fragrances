
import { useState } from "react";
import { Outlet } from "react-router-dom";
import { Menu } from "lucide-react";

import Sidebar from "./Sidebar";
import Header from "./Header";

function AdminLayout() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FAF8F3] flex">

      {/* Sidebar */}
      <Sidebar
        isOpen={isOpen}
        setIsOpen={setIsOpen}
      />

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">

        {/* Mobile Menu Button */}
        <div className="lg:hidden bg-white border-b border-[#D8D0C4] px-4 py-3">
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="text-[#30251F]"
            aria-label="Open sidebar"
          >
            <Menu size={24} />
          </button>
        </div>

        {/* Existing Header */}
        <Header />

        {/* Page Content */}
        <main className="flex-1 min-w-0 p-4 sm:p-5 md:p-8">
          <Outlet />
        </main>

      </div>
    </div>
  );
}

export default AdminLayout;
