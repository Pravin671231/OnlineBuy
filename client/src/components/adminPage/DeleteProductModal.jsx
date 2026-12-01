
import { useState } from "react";

import {
  FaTrash,
  FaTimes,
  FaExclamationTriangle,
} from "react-icons/fa";

const DeleteProductModal = ({
  isOpen,
  product,
  onClose,
  onConfirm,
}) => {
  const [deleting, setDeleting] = useState(false);

  if (!isOpen || !product) return null;

  const handleDelete = async () => {
    try {
      setDeleting(true);

      await onConfirm();

    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/50 p-4">

      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">

        {/* CLOSE BUTTON */}
        <div className="flex justify-end">

          <button
            onClick={onClose}
            disabled={deleting}
            className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-red-500"
          >
            <FaTimes />
          </button>

        </div>

        {/* ICON */}
        <div className="flex justify-center">

          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-red-600">
            <FaExclamationTriangle size={28} />
          </div>

        </div>

        {/* CONTENT */}
        <div className="mt-5 text-center">

          <h2 className="text-xl font-bold text-gray-800">
            Delete Product?
          </h2>

          <p className="mt-2 text-sm leading-6 text-gray-500">
            Are you sure you want to delete this product?
            This action cannot be undone.
          </p>

          {/* PRODUCT DETAILS */}
          <div className="mt-5 flex items-center gap-3 rounded-xl border border-gray-100 bg-gray-50 p-3 text-left">

            <img
              src={product.thumbnail}
              alt={product.title}
              className="h-14 w-14 rounded-lg border border-gray-200 object-cover"
            />

            <div className="min-w-0">

              <h3 className="truncate text-sm font-semibold text-gray-800">
                {product.title}
              </h3>

              <p className="mt-1 text-xs text-gray-500">
                SKU: {product.sku || "-"}
              </p>

              <p className="mt-1 text-sm font-semibold text-gray-700">
                ₹{Number(product.price || 0).toLocaleString("en-IN")}
              </p>

            </div>

          </div>

        </div>

        {/* BUTTONS */}
        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row">

          <button
            onClick={onClose}
            disabled={deleting}
            className="flex-1 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            onClick={handleDelete}
            disabled={deleting}
            className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <FaTrash />

            {deleting ? "Deleting..." : "Delete Product"}
          </button>

        </div>

      </div>

    </div>
  );
};

export default DeleteProductModal;
