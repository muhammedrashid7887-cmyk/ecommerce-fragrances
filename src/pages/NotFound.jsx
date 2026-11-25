
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#FAF8F3] flex flex-col items-center justify-center text-center px-5">

      <h2 className="font-serif text-xl tracking-[5px] text-[#59483C]">
        AURÉLIA
      </h2>

      <h1 className="font-serif text-8xl md:text-9xl text-[#30251F] mt-6">
        404
      </h1>

      <h2 className="text-2xl md:text-3xl font-serif text-[#30251F] mt-4">
        Page Not Found
      </h2>

      <p className="text-[#8A7767] max-w-sm mt-4">
        The page you are looking for doesn't exist
        or has been moved.
      </p>

      <button
        onClick={() => navigate("/")}
        className="flex items-center gap-2 bg-[#30251F] text-white px-6 py-3 mt-8 hover:bg-[#59483C] transition cursor-pointer"
      >
        <ArrowLeft size={18} />
        Back to Home
      </button>

    </div>
  );
}

export default NotFound;
