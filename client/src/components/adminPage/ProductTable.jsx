
import { useEffect, useState } from "react";

import {
  FaPlus,
  FaEdit,
  FaTrash,
  FaSearch,
  FaBoxOpen,
} from "react-icons/fa";


import ProductModal from "./ProductModal";
import DeleteProductModal from "./DeleteProductModal";
import useOwnProduct from "../../hooks/useOwnProduct";

const ProductTable = () => {
  const {
    products,
    pagination,
    loading,
    getAllProducts,
    addNewProduct,
    updateExistingProduct,
    deleteExistingProduct,
  } = useOwnProduct();

  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [deleteProduct, setDeleteProduct] = useState(null);
  const [saving, setSaving] = useState(false);

  const currentPage = pagination?.page || 1;
  const totalPages = pagination?.totalPages || 1;
  const limit = pagination?.limit || 10;

  useEffect(() => {
    getAllProducts(currentPage, limit);
  }, [getAllProducts, currentPage, limit]);

  // ADD / UPDATE PRODUCT
  const handleSubmit = async (payload) => {
    try {
      setSaving(true);

      if (selectedProduct) {
        await updateExistingProduct(
          selectedProduct._id,
          payload
        ).unwrap();
      } else {
        await addNewProduct(payload).unwrap();
      }

      setModalOpen(false);
      setSelectedProduct(null);

      getAllProducts(currentPage, limit);
    } catch (error) {
      console.error("Product save failed:", error);
    } finally {
      setSaving(false);
    }
  };

  // EDIT PRODUCT
  const handleEdit = (product) => {
    setSelectedProduct(product);
    setModalOpen(true);
  };

  // DELETE PRODUCT
  const handleDelete = async () => {
    if (!deleteProduct) return;

    try {
      await deleteExistingProduct(deleteProduct._id).unwrap();

      setDeleteProduct(null);

      const nextPage =
        products.length === 1 && currentPage > 1
          ? currentPage - 1
          : currentPage;

      getAllProducts(nextPage, limit);
    } catch (error) {
      console.error("Product delete failed:", error);
    }
  };

  // SEARCH PRODUCTS
  const filteredProducts = products?.filter((product) => {
    const query = search.toLowerCase();

    return (
      product.title?.toLowerCase().includes(query) ||
      product.sku?.toLowerCase().includes(query) ||
      product.category?.toLowerCase().includes(query)
    );
  }) || [];

  return (
    <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">

      {/* HEADER */}
      <div className="flex flex-col gap-4 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:justify-between">

        <div>
          <h2 className="text-lg font-bold text-gray-800">
            Product Management
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Manage your store products
          </p>
        </div>

        <button
          onClick={() => {
            setSelectedProduct(null);
            setModalOpen(true);
          }}
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          <FaPlus />
          Add Product
        </button>

      </div>

      {/* SEARCH */}
      <div className="border-b border-gray-100 p-5">

        <div className="relative max-w-sm">

          <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500"
          />

        </div>

      </div>

      {/* TABLE */}
      <div className="overflow-x-auto">

        <table className="w-full min-w-[850px] text-left">

          <thead className="bg-gray-50 text-xs uppercase text-gray-500">

            <tr>
              <th className="px-5 py-4">Product</th>
              <th className="px-5 py-4">SKU</th>
              <th className="px-5 py-4">Category</th>
              <th className="px-5 py-4">Price</th>
              <th className="px-5 py-4">Stock</th>
              <th className="px-5 py-4">Rating</th>
              <th className="px-5 py-4 text-center">Actions</th>
            </tr>

          </thead>

          <tbody className="divide-y divide-gray-100">

            {loading ? (
              <tr>
                <td colSpan="7" className="py-12 text-center text-gray-500">
                  Loading products...
                </td>
              </tr>
            ) : filteredProducts.length > 0 ? (

              filteredProducts.map((product) => (

                <tr
                  key={product._id}
                  className="transition hover:bg-gray-50"
                >

                  {/* PRODUCT */}
                  <td className="px-5 py-4">

                    <div className="flex items-center gap-3">

                      <img
                        src={product.thumbnail}
                        alt={product.title}
                        className="h-12 w-12 rounded-lg border border-gray-100 object-cover"
                      />

                      <div>
                        <p className="max-w-[180px] truncate text-sm font-semibold text-gray-800">
                          {product.title}
                        </p>

                        <p className="text-xs text-gray-400">
                          Product
                        </p>
                      </div>

                    </div>

                  </td>

                  {/* SKU */}
                  <td className="px-5 py-4 text-sm text-gray-600">
                    {product.sku || "-"}
                  </td>

                  {/* CATEGORY */}
                  <td className="px-5 py-4">

                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-600">
                      {product.category}
                    </span>

                  </td>

                  {/* PRICE */}
                  <td className="px-5 py-4 text-sm font-semibold text-gray-800">
                    ₹{Number(product.price || 0).toLocaleString("en-IN")}
                  </td>

                  {/* STOCK */}
                  <td className="px-5 py-4">

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        product.stock > 10
                          ? "bg-green-50 text-green-600"
                          : product.stock > 0
                          ? "bg-yellow-50 text-yellow-600"
                          : "bg-red-50 text-red-600"
                      }`}
                    >
                      {product.stock}
                    </span>

                  </td>

                  {/* RATING */}
                  <td className="px-5 py-4 text-sm text-gray-600">
                    ⭐ {Number(product.rating || 0).toFixed(1)}
                  </td>

                  {/* ACTIONS */}
                  <td className="px-5 py-4">

                    <div className="flex items-center justify-center gap-2">

                      <button
                        onClick={() => handleEdit(product)}
                        className="rounded-lg bg-blue-50 p-2 text-blue-600 transition hover:bg-blue-100"
                        title="Edit Product"
                      >
                        <FaEdit />
                      </button>

                      <button
                        onClick={() => setDeleteProduct(product)}
                        className="rounded-lg bg-red-50 p-2 text-red-600 transition hover:bg-red-100"
                        title="Delete Product"
                      >
                        <FaTrash />
                      </button>

                    </div>

                  </td>

                </tr>

              ))

            ) : (

              <tr>
                <td colSpan="7" className="py-12 text-center">

                  <FaBoxOpen className="mx-auto mb-3 text-4xl text-gray-300" />

                  <p className="font-medium text-gray-600">
                    No products found
                  </p>

                  <p className="mt-1 text-sm text-gray-400">
                    Add a product or try another search.
                  </p>

                </td>
              </tr>

            )}

          </tbody>

        </table>

      </div>

      {/* PAGINATION */}
      <div className="flex flex-col items-center justify-between gap-4 border-t border-gray-100 p-5 sm:flex-row">

        <p className="text-sm text-gray-500">
          Page {currentPage} of {totalPages}
        </p>

        <div className="flex gap-2">

          <button
            disabled={currentPage <= 1 || loading}
            onClick={() => getAllProducts(currentPage - 1, limit)}
            className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Previous
          </button>

          <button
            disabled={currentPage >= totalPages || loading}
            onClick={() => getAllProducts(currentPage + 1, limit)}
            className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next
          </button>

        </div>

      </div>

      {/* ADD / EDIT MODAL */}
      <ProductModal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setSelectedProduct(null);
        }}
        onSubmit={handleSubmit}
        product={selectedProduct}
        loading={saving}
      />

      {/* DELETE MODAL */}
      <DeleteProductModal
        isOpen={!!deleteProduct}
        product={deleteProduct}
        onClose={() => setDeleteProduct(null)}
        onConfirm={handleDelete}
      />

    </div>
  );
};

export default ProductTable;
