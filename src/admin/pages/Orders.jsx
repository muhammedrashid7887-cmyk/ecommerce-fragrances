
import { Search, ShoppingBag, Eye, ChevronDown, X } from "lucide-react";
import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getOrders, updateOrderStatus } from "../../services/orderService";

function Orders() {
  const queryClient = useQueryClient();

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);
  const [selectedOrder, setSelectedOrder] = useState(null);

  // Fetch orders
  const {
    data: orders = [],
    isPending,
    isError,
  } = useQuery({
    queryKey: ["orders"],
    queryFn: getOrders,
  });

  // Update status
  const statusMutation = useMutation({
    mutationFn: updateOrderStatus,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["orders"],
      });
    },
    onError: (error) => {
      alert(error.message);
    },
  });

  // Remove invalid orders
  const validOrders = orders.filter((order) => order.id);

  // Search and status filter
  const filteredOrders = validOrders.filter((order) => {
    const matchesSearch =
      String(order.id).toLowerCase().includes(search.toLowerCase()) ||
      order.name?.toLowerCase().includes(search.toLowerCase()) ||
      order.email?.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      status === "all" ||
      (order.status || "pending").toLowerCase() === status;

    return matchesSearch && matchesStatus;
  });

  // Sort orders
  const sortedOrders = [...filteredOrders].sort((a, b) => {
    const dateA = new Date(a.createdAt || Number(a.id)).getTime();
    const dateB = new Date(b.createdAt || Number(b.id)).getTime();

    return sort === "newest"
      ? dateB - dateA
      : dateA - dateB;
  });

  // Pagination
  const perPage = 6;
  const totalPages = Math.ceil(sortedOrders.length / perPage);
  const currentPage = Math.min(page, totalPages || 1);

  const currentOrders = sortedOrders.slice(
    (currentPage - 1) * perPage,
    currentPage * perPage
  );

  if (isPending) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <div className="w-10 h-10 border-4 border-[#E8DCD2] border-t-[#30251F] rounded-full animate-spin" />
        <p className="text-sm text-[#806B57]">
          Loading orders...
        </p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-3">
        <ShoppingBag size={35} className="text-red-500" />
        <h2 className="font-serif text-xl text-[#30251F]">
          Failed to load orders
        </h2>
        <p className="text-sm text-[#806B57]">
          Please try again later.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">

      {/* Heading */}
      <div className="mb-8">
        <h1 className="font-serif text-3xl text-[#30251F]">
          All Orders
        </h1>

        <p className="text-sm text-[#9B8066] mt-2">
          View and manage customer orders.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="bg-white border border-[#D8D0C4] p-4 mb-6 rounded-xl">
        <div className="flex flex-col md:flex-row justify-between gap-4">

          {/* Search */}
          <div className="flex items-center gap-3 border border-[#D8D0C4] px-4 py-3 rounded-lg w-full md:max-w-md">
            <Search size={18} className="text-[#9B8066]" />

            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search by Order ID or customer..."
              className="w-full bg-transparent outline-none text-sm text-[#30251F]"
            />
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-3">

            <select
              value={status}
              onChange={(e) => {
                setStatus(e.target.value);
                setPage(1);
              }}
              className="border border-[#D8D0C4] px-4 py-3 rounded-lg text-sm text-[#30251F] bg-white outline-none"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="processing">Processing</option>
              <option value="packed">Packed</option>
              <option value="shipped">Shipped</option>
              <option value="delivered">Delivered</option>
            </select>

            <select
              value={sort}
              onChange={(e) => {
                setSort(e.target.value);
                setPage(1);
              }}
              className="border border-[#D8D0C4] px-4 py-3 rounded-lg text-sm text-[#30251F] bg-white outline-none"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
            </select>

          </div>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white border border-[#D8D0C4] rounded-xl overflow-x-auto">

        <table className="w-full min-w-238 text-left">

          <thead className="bg-[#F5E8DE] border-b border-[#E8DCD2]">
            <tr className="text-xs uppercase tracking-wide text-[#30251F]">
              <th className="px-5 py-4 font-medium">Order ID</th>
              <th className="px-5 py-4 font-medium">Customer</th>
              <th className="px-5 py-4 font-medium">Date</th>
              <th className="px-5 py-4 font-medium">Products</th>
              <th className="px-5 py-4 font-medium">Amount</th>
              <th className="px-5 py-4 font-medium">Status</th>
              <th className="px-5 py-4 font-medium">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#EEE5DD]">
            {currentOrders.map((order) => (
              <tr
                key={order.id}
                className="hover:bg-[#FAF8F3] transition"
              >

                {/* Order ID */}
                <td className="px-5 py-4 text-sm font-medium text-[#30251F]">
                  #{order.id}
                </td>

                {/* Customer */}
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">

                    <div className="w-10 h-10 rounded-full bg-[#F2E6DC] flex items-center justify-center text-[#806B57] font-medium">
                      {order.name?.charAt(0).toUpperCase()}
                    </div>

                    <div>
                      <p className="text-sm font-medium text-[#30251F]">
                        {order.name}
                      </p>

                      <p className="text-xs text-[#9B8066] mt-1">
                        {order.email}
                      </p>
                    </div>

                  </div>
                </td>

                {/* Date */}
                <td className="px-5 py-4 text-sm text-[#62564D]">
                  {order.createdAt
                    ? new Date(order.createdAt).toLocaleDateString("en-IN")
                    : "—"}
                </td>

                {/* Products Count */}
                <td className="px-5 py-4 text-sm text-[#62564D]">
                  {order.products?.length ?? 0}
                </td>

                {/* Amount */}
                <td className="px-5 py-4 text-sm font-medium text-[#30251F]">
                  ₹{Number(order.total || 0).toLocaleString("en-IN")}
                </td>

                {/* Status Dropdown */}
                <td className="px-5 py-4">
                  <div className="relative w-36">

                    <select
                      value={(order.status || "pending").toLowerCase()}
                      onChange={(e) =>
                        statusMutation.mutate({
                          id: order.id,
                          status: e.target.value,
                        })
                      }
                      disabled={statusMutation.isPending}
                      className="w-full appearance-none border border-[#D8D0C4] bg-white text-[#30251F] rounded-lg px-3 py-2 pr-9 text-sm outline-none cursor-pointer focus:border-[#9B8066] disabled:opacity-50"
                    >
                      <option value="pending">Pending</option>
                      <option value="processing">Processing</option>
                      <option value="packed">Packed</option>
                      <option value="shipped">Shipped</option>
                      <option value="delivered">Delivered</option>
                      <option value="cancel">cancel</option>
                    </select>

                    <ChevronDown
                      size={15}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#806B57] pointer-events-none"
                    />

                  </div>
                </td>

                {/* View Button */}
                <td className="px-5 py-4">
                  <button
                    type="button"
                    onClick={() => setSelectedOrder(order)}
                    className="flex items-center gap-2 border border-[#D8D0C4] px-4 py-2 rounded-lg text-sm text-[#30251F] hover:bg-[#F5F0E9] transition"
                  >
                    <Eye size={16} />
                    View
                  </button>
                </td>

              </tr>
            ))}
          </tbody>
        </table>

        {/* Empty State */}
        {currentOrders.length === 0 && (
          <div className="flex flex-col items-center py-16 text-[#9B8066]">
            <ShoppingBag size={35} strokeWidth={1.3} />

            <p className="text-sm mt-4">
              No orders to display.
            </p>
          </div>
        )}

      </div>

      {/* Pagination */}
      <div className="flex flex-wrap justify-between items-center gap-4 mt-7">

        <p className="text-sm text-[#806B57]">
          Showing {currentOrders.length} of {sortedOrders.length} orders
        </p>

        <div className="flex items-center gap-2">

          <button
            type="button"
            onClick={() => setPage(currentPage - 1)}
            disabled={currentPage === 1}
            className="border border-[#D8D0C4] rounded-lg px-4 py-2 text-sm disabled:opacity-50"
          >
            Previous
          </button>

          <span className="bg-[#30251F] text-white px-4 py-2 rounded-lg text-sm">
            {currentPage}/{totalPages || 1}
          </span>

          <button
            type="button"
            onClick={() => setPage(currentPage + 1)}
            disabled={currentPage >= totalPages}
            className="border border-[#D8D0C4] rounded-lg px-4 py-2 text-sm disabled:opacity-50"
          >
            Next
          </button>

        </div>
      </div>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl w-full max-w-lg p-6 max-h-[85vh] overflow-y-auto">

            <div className="flex items-center justify-between mb-5">
              <h2 className="font-serif text-2xl text-[#30251F]">
                Order Details
              </h2>

              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="text-[#806B57] hover:text-[#30251F]"
              >
                <X size={22} />
              </button>
            </div>

            <div className="space-y-3 text-sm text-[#62564D]">
              <p><strong>Order ID:</strong> #{selectedOrder.id}</p>
              <p><strong>Customer:</strong> {selectedOrder.name}</p>
              <p><strong>Email:</strong> {selectedOrder.email}</p>
              <p><strong>Phone:</strong> {selectedOrder.phone}</p>
              <p>
                <strong>Address:</strong>{" "}
                {selectedOrder.address}, {selectedOrder.city},
                {" "}{selectedOrder.pincode}, {selectedOrder.country}
              </p>
              <p><strong>Payment:</strong> {selectedOrder.payment}</p>
              <p>
                <strong>Status:</strong>{" "}
                {selectedOrder.status || "Pending"}
              </p>
            </div>

            <h3 className="font-serif text-lg text-[#30251F] mt-6 mb-3">
              Products
            </h3>

            <div className="space-y-3">
              {selectedOrder.products?.map((product, index) => (
                <div
                  key={`${product.id}-${index}`}
                  className="flex items-center gap-4 border border-[#EEE5DD] p-3 rounded-lg"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-14 h-14 object-cover rounded-lg"z
                  />

                  <div className="flex-1">
                    <p className="text-sm font-medium text-[#30251F]">
                      {product.name}
                    </p>
                    <p className="text-xs text-[#806B57]">
                      Quantity: {product.quantity}
                    </p>
                  </div>

                  <p className="text-sm text-[#30251F]">
                    ₹{Number(product.price * product.quantity).toLocaleString("en-IN")}
                  </p>
                </div>
              ))}
            </div>

            <div className="border-t border-[#EEE5DD] mt-5 pt-4 flex justify-between font-medium text-[#30251F]">
              <span>Total Amount</span>
              <span>
                ₹{Number(selectedOrder.total || 0).toLocaleString("en-IN")}
              </span>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

export default Orders;
