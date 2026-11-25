import api from "./api";

// Get All Products
export const getProducts = async () => {
  const res = await api.get("/products");
  return res.data;
};

// Get Single Product
export const getProductById = async (id) => {
  const res = await api.get(`/products/${id}`);
  return res.data;
};

// Add Product
export const addProduct = async (product) => {
  const res = await api.post("/products", product);
  return res.data;
};

// Edit Product
export const editProducts = async ({ id, product }) => {
  const res = await api.patch(`/products/${id}`, product);
  return res.data;
};

// Delete Product
export const deleteProduct = async (id) => {
  const res = await api.patch(`/products/${id}`, {
    isDeleted: true,
  });
  return res.data;
};





















// // restore product
// export const restoreProduct = async (id) => {
//   const res = await api.patch(`/products/${id}`, {
//     isDeleted: false,
//   });
//   return res.data;
// };