import {
  Package,
  Users,
  ShoppingBag,
  IndianRupee,
  Clock,
  Truck,
  CheckCircle,
  XCircle,
} from "lucide-react";

import { useQuery } from "@tanstack/react-query";

import { getProducts } from "../../services/productService";
import { getUsers } from "../../services/authService";
import { getOrders } from "../../services/orderService";

function Dashboard() {

  const { data: products = [] } = useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });

  const { data: users = [] } = useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
  });

  const { data: orders = [] } = useQuery({
    queryKey: ["orders"],
    queryFn: getOrders,
  });

  const revenue = orders
    .filter((order) => order.status === "delivered")
    .reduce((total, order) => total + (Number(order.total) || 0), 0);

  const activeProducts = products.filter(
    (product) => !product.isDeleted
  );

  // ORDER STATUS

  const pending = orders.filter(
    (order) => order.status === "pending"
  ).length;

  const shipped = orders.filter(
    (order) => order.status === "shipped"
  ).length;

  const delivered = orders.filter(
    (order) => order.status === "delivered"
  ).length;

  const cancelled = orders.filter(
    (order) => order.status === "cancelled"
  ).length;

  // DASHBOARD CARDS

  const cards = [
    { title: "Products", icon: Package, value: activeProducts.length },
    { title: "Users", icon: Users, value: users.length },
    { title: "Orders", icon: ShoppingBag, value: orders.length },
    {
      title: "Revenue",
      icon: IndianRupee,
      value: `₹${revenue.toLocaleString("en-IN")}`,
    },
  ];

  // ORDER STATUS CARDS

  const statusCards = [
    {
      title: "Pending",
      icon: Clock,
      value: pending,
      color: "text-amber-600",
    },
    {
      title: "Shipped",
      icon: Truck,
      value: shipped,
      color: "text-blue-600",
    },
    {
      title: "Delivered",
      icon: CheckCircle,
      value: delivered,
      color: "text-green-600",
    },
    {
      title: "Cancelled",
      icon: XCircle,
      value: cancelled,
      color: "text-red-600",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto">

      <div className="mb-8">
        <h1 className="font-serif text-3xl text-[#30251F]">
          Welcome back, Admin
        </h1>

        <p className="text-sm text-[#9B8066] mt-2">
          Here is an overview of your store.
        </p>
      </div>

      {/* DASHBOARD CARDS */}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="bg-white border border-[#D8D0C4] p-6"
            >
              <div className="flex justify-between items-center mb-6">

                <p className="text-sm text-[#806B57]">
                  {card.title}
                </p>

                <Icon
                  size={21}
                  strokeWidth={1.5}
                  className="text-[#9B8066]"
                />

              </div>

              <h2 className="font-serif text-3xl text-[#30251F]">
                {card.value}
              </h2>

            </div>
          );
        })}

      </div>

      {/* ORDER STATUS SECTION */}

      <div className="mt-10">

        <h2 className="font-serif text-2xl text-[#30251F] mb-5">
          Order Status
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

          {statusCards.map((card) => {
            const Icon = card.icon;

            return (
              <div
                key={card.title}
                className="bg-white border border-[#D8D0C4] p-5"
              >

                <div className="flex items-center justify-between">

                  <div className="flex items-center gap-3">

                    <Icon
                      size={20}
                      strokeWidth={1.5}
                      className={card.color}
                    />

                    <p className="text-sm text-[#806B57]">
                      {card.title}
                    </p>

                  </div>

                  <h2 className={`font-serif text-2xl ${card.color}`}>
                    {card.value}
                  </h2>

                </div>

              </div>
            );
          })}

        </div>
      </div>

    </div>
  );
}

export default Dashboard;