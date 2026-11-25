import { useLocation } from "react-router-dom";

function Header() {
  const { pathname } = useLocation();

  const title = pathname.split("/")[2] || "Dashboard";

  return (
    <header className="h-16 bg-[#FFFEFC] border-b border-[#D8D0C4] px-6 md:px-10 flex items-center justify-between">
      <div>
        <p className="text-[10px] tracking-[2px] text-[#9B8066]">
          AURÉLIA / ADMIN
        </p>

        <h2 className="font-serif text-xl text-[#30251F] capitalize">
          {title}
        </h2>
      </div>

      <p className="text-xs text-[#806B57]">Admin</p>
    </header>
  );
}

export default Header;