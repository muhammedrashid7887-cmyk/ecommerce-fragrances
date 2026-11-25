
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import ProductCard from "../components/ProductCard";
import { getProducts } from "../services/productService";
import { useLocation } from "react-router-dom";

function Products() {

    const location = useLocation()

    
    const [sort, setSort] = useState("");
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);
    const [category, setCategory] = useState(location.state?.category || "all");
    const perPage = 6;

    // Fetch products from JSON Server
    const {
        data: products = [],
        isPending,
        isError,
        error,
    } = useQuery({
        queryKey: ["products"],
        queryFn: getProducts,
    });

    // Get categories from products
    const categories = [
        "all",
        ...new Set(products.map((product) => product.category)),
    ];

    // Search and category filter
    const filteredProducts = products.filter(
        (product) =>
            (
                (product.name || "")
                    .toLowerCase()
                    .includes(search.toLowerCase()) ||
                (product.subtitle || "")
                    .toLowerCase()
                    .includes(search.toLowerCase())
            ) &&
            (
                category === "all" ||
                product.category === category
            )
    );

    // Sort products
    const sortedProducts = [...filteredProducts];

    if (sort === "high") {
        sortedProducts.sort((a, b) => b.price - a.price);
    } else if (sort === "low") {
        sortedProducts.sort((a, b) => a.price - b.price);
    }

    // Pagination
    const totalPages = Math.ceil(sortedProducts.length / perPage);
    const currentPage = Math.min(page, Math.max(totalPages, 1));

    // 6 product

    const currentProducts = sortedProducts.slice(
        (currentPage - 1) * perPage,
        currentPage * perPage
    );
    return (
        <div className="min-h-screen bg-[#FAF8F3] px-5 py-10 md:px-10 lg:px-16">
            <div className="mx-auto max-w-6xl">

                {/* PAGE HEADING */}
                <div className="mb-6 border-b border-[#D8D0C4] pb-5">
                    <p className="mb-2 text-[9px] uppercase tracking-[3px] text-[#9B8066]">
                        THE CATALOG
                    </p>

                    <div className="flex items-end justify-between">
                        <h1 className="font-serif text-3xl font-light text-[#30251F] md:text-5xl">
                            All Fragrances
                        </h1>

                        <p className="hidden text-[10px] text-[#9B8E80] md:block">
                            Discover our collection, made to be part of your story.
                        </p>
                    </div>
                </div>

                {/* SEARCH AND FILTERS */}
                <div className="mb-8 border border-[#D8D0C4] bg-[#F2EEE6] p-4">
                    <div className="flex flex-wrap items-center gap-2">

                        {/* SEARCH */}
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => {
                                setSearch(e.target.value);
                                setPage(1);
                            }}
                            placeholder="Search fragrances by name..."
                            aria-label="Search fragrances"
                            className="min-w-0 basis-full flex-1 border border-[#D8D0C4] bg-[#FFFEFC] px-3 py-2 text-xs outline-none focus:border-[#49382F] lg:basis-40"
                        />

                        {/* CATEGORY BUTTONS */}

                        {categories.map((item) => (
                            <button
                                key={item}
                                type="button"
                                onClick={() => {
                                    setCategory(item);
                                    setPage(1);
                                }}
                                className={`border border-[#D8D0C4] px-3 py-2 text-[9px] uppercase transition hover:bg-[#30251F] hover:text-white ${category === item
                                    ? "bg-[#30251F] text-white"
                                    : "bg-transparent text-[#30251F]"
                                    }`}
                            >
                                {item}
                            </button>
                        ))}

                        {/* SORT */}
                        <select
                            value={sort}
                            onChange={(e) => {
                                setSort(e.target.value);
                                setPage(1);
                            }}
                            aria-label="Sort products"
                            className="max-w-full border border-[#D8D0C4] bg-[#FFFEFC] px-3 py-2 text-[10px] outline-none"
                        >
                            <option value="">Sort by price</option>
                            <option value="high">Price: High to Low</option>
                            <option value="low">Price: Low to High</option>
                        </select>

                    </div>
                </div>

                {/* LOADING */}
                {isPending && (
                    <p className="py-10 text-center text-[#9B8066]">
                        Loading products...
                    </p>
                )}

                {/* ERROR */}
                {isError && products.length === 0 && (
                    <p className="py-10 text-center text-red-500">
                        {error?.message || "Failed to load products."}
                    </p>
                )}

                {/* PRODUCTS */}
                {!isPending && (!isError || products.length > 0) && (
                    <>
                        {isError && (
                            <p className="mb-4 text-center text-red-500">
                                Could not refresh products. Showing previously loaded data.
                            </p>
                        )}

                        {/* PRODUCT COUNT */}
                        <p className="mb-4 text-[9px] uppercase tracking-wider text-[#9B8066]">
                            Showing {currentProducts.length} of{" "}
                            {sortedProducts.length} products
                        </p>

                        {/* PRODUCT GRID */}
                        <div className="grid grid-cols-1 gap-6 min-[425px]:grid-cols-2 md:grid-cols-3 md:gap-8">
                            {currentProducts.map((pt) => (
                                <ProductCard key={pt.id} product={pt} />
                            ))}
                        </div>

                        {/* EMPTY MESSAGE */}
                        {sortedProducts.length === 0 && (
                            <p className="py-10 text-center text-[#9B8066]">
                                No products found.
                            </p>
                        )}

                        {/* PAGINATION */}
                        {totalPages > 1 && (
                            <div className="mt-10 flex items-center justify-center gap-2 border-t border-[#D8D0C4] pt-6">

                                {/* PREVIOUS */}
                                <button
                                    type="button"
                                    onClick={() => setPage(currentPage - 1)}
                                    disabled={currentPage === 1}
                                    className="border border-[#D8D0C4] px-3 py-2 text-[9px] text-[#9B8E80] disabled:opacity-40"
                                >
                                    PREV
                                </button>

                                {/* PAGE NUMBERS */}
                                {Array.from({ length: totalPages }, (_, i) => (
                                    <button
                                        key={i}
                                        type="button"
                                        onClick={() => setPage(i + 1)}
                                        aria-label={`Page ${i + 1}`}
                                        aria-current={currentPage === i + 1 ? "page" : undefined}
                                        className={`h-7 w-7 text-[10px] ${currentPage === i + 1
                                            ? "bg-[#30251F] text-white"
                                            : "border border-[#D8D0C4]"
                                            }`}
                                    >
                                        {i + 1}
                                    </button>
                                ))}

                                {/* NEXT */}
                                <button
                                    type="button"
                                    onClick={() => setPage(currentPage + 1)}
                                    disabled={currentPage === totalPages}
                                    className="border border-[#D8D0C4] px-3 py-2 text-[9px] disabled:opacity-40"
                                >
                                    NEXT
                                </button>

                            </div>
                        )}
                    </>
                )}

            </div>
        </div>
    );
}

export default Products;
