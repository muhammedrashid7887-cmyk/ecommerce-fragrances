
import api from "./api";

export const getOrders = async () => {
  const res = await api.get("/orders");
  return res.data;
};

export const createOrder = async (order) => {
  const res = await api.post("/orders", order);
  return res.data;
};

// Update order status
export const updateOrderStatus = async ({ id, status }) => {
  const res = await api.patch(`/orders/${id}`, {
    status,
  });

  return res.data;
};