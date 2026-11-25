import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getAdmin } from "../../services/authService";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { adminLogin } from "../../redux/Slices/authSlice";

function AdminLogin() {
  const nav = useNavigate();
  const dispatch = useDispatch();

  const user = useSelector((state) => state.auth.user);

  const [showpass, setShowpass] = useState(false);
  const [Email, setEmail] = useState("");
  const [Password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  // FETCH ADMIN
  const {
    data: admin = {},
    isPending,
    isError,
    error,
  } = useQuery({
    queryKey: ["admin"],
    queryFn: getAdmin,
  });

  // LOGIN FUNCTION
  const handle = (e) => {
    e.preventDefault();

    if (isPending || isError) return;

    if (user) {
      setLoginError("Please logout from your user account");
      return;
    }

const currentAdmin = admin;

if (currentAdmin.email.toLowerCase() !== Email.trim().toLowerCase()) {
  setLoginError("Invalid admin email");
  return;
}

    if (!currentAdmin) {
      setLoginError("Invalid admin email");
      return;
    }

    if (currentAdmin.password !== Password) {
      setLoginError("Invalid password");
      return;
    }

    setLoginError("");

    const adminData = {
      id: currentAdmin.id,
      email: currentAdmin.email,
    };

    // LOCAL STORAGE
    localStorage.removeItem("user");

    localStorage.setItem(
      "admin",
      JSON.stringify(adminData)
    );

    // REDUX
    dispatch(adminLogin(adminData));

    // NAVIGATION
    nav("/admin/dashboard", { replace: true });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#FAF8F3] px-6 py-14 text-[#30251F]">

      <div className="grid w-full max-w-5xl grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">

        {/* LEFT SECTION */}
        <div className="min-w-0">

          <p className="mb-2 text-[9px] uppercase tracking-[2px] text-[#6B5545]">
            AURÉLIA / ADMIN PORTAL
          </p>

          <h1 className="mb-4 font-serif text-4xl font-light leading-tight text-[#30251F] md:text-5xl">
            Welcome, Admin.
          </h1>

          <p className="max-w-lg text-sm leading-6 text-[#75685F]">
            Sign in to manage products, customers,
            and orders from your dashboard.
          </p>

        </div>

        {/* RIGHT LOGIN FORM */}
        <div className="mx-auto w-full max-w-md border border-[#E1D7C9] bg-[#FFFEFC] p-6 sm:p-8">

          <h2 className="mb-6 font-serif text-[26px] font-light text-[#30251F]">
            Admin Sign In
          </h2>

          <form onSubmit={handle}>

            {/* EMAIL */}
            <div className="mb-4">

              <label
                htmlFor="admin-email"
                className="mb-2 block text-[10px] uppercase tracking-[1px] text-[#75685F]"
              >
                EMAIL ADDRESS *
              </label>

              <input
                value={Email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setLoginError("");
                }}
                id="admin-email"
                type="email"
                placeholder="admin@example.com"
                required
                className="h-10 w-full border border-[#E1D7C9] bg-[#FAF8F3] px-3 text-xs text-[#30251F] outline-none placeholder:text-[#A99B8F] focus:border-[#30251F]"
              />

            </div>

            {/* PASSWORD */}
            <div className="mb-5">

              <label
                htmlFor="admin-password"
                className="mb-2 block text-[10px] uppercase tracking-[1px] text-[#75685F]"
              >
                PASSWORD *
              </label>

              <div className="relative">

                <input
                  value={Password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setLoginError("");
                  }}
                  id="admin-password"
                  type={showpass ? "text" : "password"}
                  placeholder="Enter your password"
                  required
                  className="h-10 w-full border border-[#E1D7C9] bg-[#FAF8F3] px-3 pr-12 text-xs text-[#30251F] outline-none placeholder:text-[#A99B8F] focus:border-[#30251F]"
                />

                <button
                  type="button"
                  onClick={() => setShowpass(!showpass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#75685F] hover:text-[#30251F]"
                  aria-label={
                    showpass ? "Hide password" : "Show password"
                  }
                >
                  {showpass ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>

              </div>
            </div>

            {/* LOGIN ERROR */}
            {loginError && (
              <p className="mb-4 text-xs text-red-500">
                {loginError}
              </p>
            )}

            {/* API ERROR */}
            {isError && (
              <p className="mb-4 text-xs text-red-500">
                {error?.message || "Unable to load admin details"}
              </p>
            )}

            {/* SIGN IN BUTTON */}
            <button
              type="submit"
              disabled={isPending || isError}
              className="h-10 w-full bg-[#30251F] text-[10px] font-bold tracking-wider text-white transition hover:bg-[#514035] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isPending ? "PLEASE WAIT..." : "LOGIN"}
            </button>

          </form>

        </div>
      </div>
    </div>
  );
}

export default AdminLogin;