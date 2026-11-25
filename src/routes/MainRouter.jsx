import {
  BrowserRouter,
  Routes,
  Route,
  Outlet,
  Navigate,
} from "react-router-dom";

import { useSelector } from "react-redux";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProtectedRoute from "./ProtectedRoute";

// Customer Pages
import NotFound from "../pages/NotFound";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Products from "../pages/Products";
import ProductDetails from "../pages/ProductDetails";
import Cart from "../pages/Cart";
import Checkout from "../pages/CheckOut";
import OrderSuccess from "../pages/OrderSucess";
import Orders from "../pages/Orders";
import Wishlist from "../pages/whishlist";
import About from "../pages/About";

// Admin Pages
import AdminLayout from "../admin/components/AdminLayout";
import Dashboard from "../admin/pages/Dashboard";
import AdminProducts from "../admin/pages/Products";
import AdminUsers from "../admin/pages/Users";
import AdminOrders from "../admin/pages/Orders";
import AdminLogin from "../admin/pages/AdminLogin";
import ProductForm from "../admin/components/ProductForm";

function CustomerLayout() {
  
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
}

function MainRouter() {
  const { user, admin } = useSelector((state) => state.auth);

  return (
    <BrowserRouter>
      <Routes>

        {/* CUSTOMER ROUTES */}

        <Route
          element={
            admin
              ? <Navigate to="/admin/dashboard" replace />
              : <CustomerLayout />
          }
        >

          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetails />} />
          <Route path="/about" element={<About />} />
          <Route path="/wishlist" element={<Wishlist />} />

          <Route
            path="/login"
            element={user ? <Navigate to="/" replace /> : <Login />}
          />

          <Route
            path="/register"
            element={user ? <Navigate to="/" replace /> : <Register />}
          />

          {/* USER PROTECTED ROUTES */}

          <Route element={<ProtectedRoute />}>

            <Route path="/cart" element={<Cart />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/checkOut" element={<Checkout />} />
            <Route path="/order-success" element={<OrderSuccess />} />

          </Route>

          <Route path="*" element={<NotFound />} />

        </Route>

        {/* ADMIN LOGIN */}

        <Route
          path="/admin/login"
          element={
            admin ? <Navigate to="/admin/dashboard" replace /> :
            user ? <Navigate to="/" replace /> :
            <AdminLogin />
          }
        />

        {/* ADMIN PROTECTED ROUTES */}

        <Route element={<ProtectedRoute role="admin" />}>

          <Route path="/admin" element={<AdminLayout />}>

            <Route index element={<Dashboard />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="products" element={<AdminProducts />} />
            <Route path="users" element={<AdminUsers />} />
            <Route path="orders" element={<AdminOrders />} />
            <Route path="productForm" element={<ProductForm />} />

          </Route>

        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default MainRouter;