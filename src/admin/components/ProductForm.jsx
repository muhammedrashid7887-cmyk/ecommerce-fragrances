import { useState } from "react";
import { X } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addProduct , editProducts } from "../../services/productService";

function ProductForm({ setShowForm, editProduct }) {

  const [name, setName] = useState(editProduct?.name || "");
  const [subtitle, setSubtitle] = useState(editProduct?.subtitle || "");
  const [price, setPrice] = useState(editProduct?.price ?? "");
  const [stock, setStock] = useState(editProduct?.stock ?? "");

  const [category, setCategory] = useState(editProduct?.category || "");
  
  const [image, setImage] = useState(editProduct?.image || "");
  const [description, setDescription] = useState(editProduct?.description || "");

  const queryClient = useQueryClient();


  


  const addMutation = useMutation({
    mutationFn: addProduct,

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      setShowForm(false);
    },

    onError: (error) => {
      alert(error.message);
    },
  });
  const editMutation = useMutation({
    mutationFn: editProducts,

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      setShowForm(false);
    },

    onError: (error) => {
      alert(error.message);
    },
  });

  const handleFn = () => {
    if (!name.trim() || !category || price === "" || stock === "") {
      alert("Please fill required fields");
      return;
    }

    const product = {
      name,
      subtitle,
      price: Number(price),
      stock: Number(stock),
      category,
      image,
      description,
    };

    if (editProduct) {
      editMutation.mutate({
        id: editProduct.id,
        product,
      });
    } else {
      addMutation.mutate(product);
    }
  };



  const inputStyle =
    "w-full border border-[#D8D0C4] rounded-lg px-4 py-3 text-sm outline-none focus:border-[#9B8066]";

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
      <div className="bg-[#FFFEFC] w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-xl shadow-xl">

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#D8D0C4]">
          <div>
            <h2 className="font-serif text-2xl text-[#30251F]">
              {editProduct ? "Edit Product" : "Add New Product"}
            </h2>
            <p className="text-xs text-[#9B8066] mt-1">
              Enter the product information below.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowForm(false)}
            className="text-[#806B57] hover:text-[#30251F]"
          >
            <X size={21} />
          </button>
        </div>

        {/* Form */}
        <div className="p-6 space-y-5">

          <div>
            <label className="block text-sm text-[#30251F] mb-2">
              Product Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter perfume name"
              className={inputStyle}
            />
          </div>

          <div>
            <label className="block text-sm text-[#30251F] mb-2">
              Subtitle
            </label>
            <input
              type="text"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              placeholder="Enter product subtitle"
              className={inputStyle}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-[#30251F] mb-2">
                Price (₹)
              </label>
              <input
                type="number"
                min="0"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="Enter price"
                className={inputStyle}
              />
            </div>

            <div>
              <label className="block text-sm text-[#30251F] mb-2">
                Stock
              </label>
              <input
                type="number"
                min="0"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                placeholder="Enter stock"
                className={inputStyle}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm text-[#30251F] mb-2">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className={inputStyle}
            >
              <option value="" disabled>Select category</option>
              <option value="Floral">Floral</option>
              <option value="Woody">Woody</option>
              <option value="Fresh">Fresh</option>
              <option value="Amber">Amber</option>
            </select>
          </div>

          <div>
            <label className="block text-sm text-[#30251F] mb-2">
              Product Image URL
            </label>
            <input
              type="url"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="https://example.com/perfume.jpg"
              className={inputStyle}
            />
          </div>

          <div>
            <label className="block text-sm text-[#30251F] mb-2">
              Description
            </label>
            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter product description..."
              className={`${inputStyle} resize-none`}
            />
          </div>

        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 px-6 py-5 border-t border-[#D8D0C4]">

          <button
            type="button"
            onClick={() => setShowForm(false)}
            className="px-5 py-2.5 border border-[#D8D0C4] rounded-lg text-sm text-[#30251F] hover:bg-[#F5F0E9] transition"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleFn}
            disabled={addMutation.isPending || editMutation.isPending}
            className="px-6 py-2.5 bg-[#30251F] text-white rounded-lg text-sm hover:bg-[#4B3A30] transition"
          >
            {editProduct ? "Update Product" : "Add Product"}
          </button>

        </div>
      </div>
    </div>
  );
}

export default ProductForm;