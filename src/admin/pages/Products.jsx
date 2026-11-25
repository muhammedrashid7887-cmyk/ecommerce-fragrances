
import { Plus, Search, Pencil, Trash2 } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getProducts, deleteProduct } from "../../services/productService";
import { useState } from "react";
import ProductForm from "../components/ProductForm";

function Products() {
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [page, setPage] = useState(1);
  
  const [deleteId, setDeleteId] = useState(null);

  const queryClient = useQueryClient();

  const deleteMutation = useMutation({
    mutationFn: deleteProduct,

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      setDeleteId(null);
    },

    onError: (error) => {
      alert(error.message);
    },
  });

  const { data: products = [] } = useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });

  // Search + Hide Soft Deleted Products
  const searchProducts = products.filter((product) => {
    return (
      !product.isDeleted &&
      product.name.toLowerCase().includes(search.toLowerCase())
    );
  });

  const perPage = 6;
  const totalPages = Math.ceil(searchProducts.length / perPage);
  const currentPage = Math.min(page, totalPages || 1);

  const currentProducts = searchProducts.slice(
    (currentPage - 1) * perPage,
    currentPage * perPage
  );

  return (
    <div className="max-w-7xl mx-auto">

      {/* Heading */}
      <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
        <div>
          <h1 className="font-serif text-3xl text-[#30251F]">
            Product Management
          </h1>

          <p className="text-sm text-[#9B8066] mt-2">
            Manage your fragrance collection.
          </p>
        </div>

        <button
          onClick={() => {
            setEditProduct(null);
            setShowForm(true);
          }}
          className="flex items-center gap-2 bg-[#30251F] text-white px-5 py-3 text-xs hover:bg-[#59483C] transition"
        >
          <Plus size={16} />
          Add Product
        </button>
      </div>

      {/* Search */}
      <div className="bg-white border border-[#D8D0C4] p-4 mb-6">
        <div className="flex items-center gap-3 border border-[#D8D0C4] px-4 py-3 max-w-sm">
          <Search size={17} className="text-[#9B8066]" />

          <input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            type="text"
            placeholder="Search products..."
            className="w-full outline-none text-sm text-[#30251F]"
          />
        </div>
      </div>

      {/* Product Table */}
      <div className="bg-white border border-[#D8D0C4] overflow-x-auto">
        <table className="w-full text-left">

          <thead className="bg-[#F5F0E9] border-b border-[#D8D0C4]">
            <tr className="text-xs text-[#806B57]">
              <th className="p-4 font-medium">Product</th>
              <th className="p-4 font-medium">Category</th>
              <th className="p-4 font-medium">Price</th>
              <th className="p-4 font-medium">Stock</th>
              <th className="p-4 font-medium">Actions</th>
            </tr>
          </thead>

          <tbody>
            {currentProducts.map((product) => (
              <tr
                key={product.id}
                className="border-b border-[#E8E1D8] hover:bg-[#FAF8F3] transition"
              >

                {/* Product */}
                <td className="p-4">
                  <div className="flex items-center gap-4">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-14 h-14 object-cover bg-[#F5F0E9]"
                    />

                    <div>
                      <p className="text-sm font-medium text-[#30251F]">
                        {product.name}
                      </p>

                      <p className="text-xs text-[#9B8066] mt-1">
                        {product.subtitle}
                      </p>
                    </div>
                  </div>
                </td>

                {/* Category */}
                <td className="p-4 text-sm text-[#806B57]">
                  {product.category}
                </td>

                {/* Price */}
                <td className="p-4 text-sm text-[#30251F]">
                  ₹{Number(product.price).toLocaleString("en-IN")}
                </td>

                {/* Stock */}
                <td className="p-4 text-sm text-[#806B57]">
                  {product.stock === 0
                    ? "Out of Stock"
                    : product.stock}
                </td>

                {/* Actions */}
                <td className="p-4">
                  <div className="flex items-center gap-3">

                    <button
                      type="button"
                      className="text-[#806B57] hover:text-[#30251F] transition"
                      title="Edit Product"
                      onClick={() => {
                        setEditProduct(product);
                        setShowForm(true);
                      }}
                    >
                      <Pencil size={17} />
                    </button>

                    {/* Delete Confirmation */}
                    {deleteId === product.id ? (
                      <>
                        <button
                          type="button"
                          disabled={deleteMutation.isPending}
                          onClick={() => deleteMutation.mutate(product.id)}
                          className="text-red-600 text-xs"
                        >
                          Confirm
                        </button>

                        <button
                          type="button"
                          onClick={() => setDeleteId(null)}
                          className="text-[#806B57] text-xs"
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        className="text-[#806B57] hover:text-red-600 transition"
                        title="Delete Product"
                        onClick={() => setDeleteId(product.id)}
                      >
                        <Trash2 size={17} />
                      </button>
                    )}

                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Empty State */}
        {searchProducts.length === 0 && (
          <div className="text-center py-14 text-sm text-[#9B8066]">
            No products to display.
          </div>
        )}
      </div>

      {/* Pagination */}
      <div className="flex justify-end items-center gap-3 mt-6">
        <button
          className="border border-[#D8D0C4] px-4 py-2 text-xs text-[#806B57]"
          onClick={() => setPage(currentPage - 1)}
          disabled={currentPage === 1}
        >
          Previous
        </button>

        <span className="text-xs text-[#30251F]">
          Page {currentPage}/{totalPages || 1}
        </span>

        <button
          className="border border-[#D8D0C4] px-4 py-2 text-xs text-[#806B57]"
          onClick={() => setPage(currentPage + 1)}
          disabled={currentPage >= totalPages}
        >
          Next
        </button>
      </div>

      {showForm && (
        <ProductForm
          setShowForm={setShowForm}
          editProduct={editProduct}
        />
      )}

    </div>
  );
}

export default Products;
