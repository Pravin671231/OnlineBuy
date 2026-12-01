
import { useEffect, useState } from "react";

import {
  FaTimes,
  FaPlus,
  FaTrash,
  FaImage,
  FaSave,
} from "react-icons/fa";

const initialForm = {
  sku: "",
  title: "",
  description: "",
  price: "",
  discountPercentage: 0,
  rating: 0,
  stock: "",
  category: "",
  thumbnail: "",
  images: [],
};

const ProductModal = ({
  isOpen,
  onClose,
  onSubmit,
  product,
  loading,
}) => {
  const [form, setForm] = useState(initialForm);
  const [imageInput, setImageInput] = useState("");

  useEffect(() => {
    if (product) {
      setForm({
        ...initialForm,
        ...product,
        price: product.price ?? "",
        stock: product.stock ?? "",
        images: product.images || [],
      });
    } else {
      setForm(initialForm);
    }

    setImageInput("");
  }, [product, isOpen]);

  if (!isOpen) return null;

  // HANDLE INPUT CHANGE
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ADD IMAGE
  const addImage = () => {
    const url = imageInput.trim();

    if (!url) return;

    if (!/^https?:\/\/.+/i.test(url)) {
      alert("Please enter a valid image URL");
      return;
    }

    setForm((prev) => ({
      ...prev,
      images: [...prev.images, url],
    }));

    setImageInput("");
  };

  // REMOVE IMAGE
  const removeImage = (index) => {
    setForm((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  // HANDLE SUBMIT
  const handleSubmit = (e) => {
    e.preventDefault();

    onSubmit({
      ...form,
      price: Number(form.price),
      discountPercentage: Number(form.discountPercentage),
      rating: Number(form.rating),
      stock: Number(form.stock),
    });
  };

  const inputClass =
    "w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  const labelClass =
    "mb-1.5 block text-sm font-medium text-gray-700";

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">

      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">

        {/* HEADER */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-100 bg-white px-6 py-4">

          <div>
            <h2 className="text-xl font-bold text-gray-800">
              {product ? "Update Product" : "Add Product"}
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Enter your product information
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-red-500"
          >
            <FaTimes size={20} />
          </button>

        </div>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="space-y-5 p-6"
        >

          {/* SKU AND TITLE */}
          <div className="grid gap-4 sm:grid-cols-2">

            <div>
              <label className={labelClass}>
                SKU *
              </label>

              <input
                name="sku"
                value={form.sku}
                onChange={handleChange}
                className={inputClass}
                placeholder="PROD-001"
                required
              />
            </div>

            <div>
              <label className={labelClass}>
                Product Name *
              </label>

              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                className={inputClass}
                placeholder="Enter product name"
                required
              />
            </div>

          </div>

          {/* DESCRIPTION */}
          <div>
            <label className={labelClass}>
              Description *
            </label>

            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              className={inputClass}
              rows={3}
              placeholder="Enter product description"
              required
            />
          </div>

          {/* PRICE, DISCOUNT AND RATING */}
          <div className="grid gap-4 sm:grid-cols-3">

            <div>
              <label className={labelClass}>
                Price *
              </label>

              <input
                type="number"
                name="price"
                value={form.price}
                onChange={handleChange}
                className={inputClass}
                min="0"
                step="0.01"
                required
              />
            </div>

            <div>
              <label className={labelClass}>
                Discount %
              </label>

              <input
                type="number"
                name="discountPercentage"
                value={form.discountPercentage}
                onChange={handleChange}
                className={inputClass}
                min="0"
                max="100"
              />
            </div>

            <div>
              <label className={labelClass}>
                Rating
              </label>

              <input
                type="number"
                name="rating"
                value={form.rating}
                onChange={handleChange}
                className={inputClass}
                min="0"
                max="5"
                step="0.1"
              />
            </div>

          </div>

          {/* STOCK AND CATEGORY */}
          <div className="grid gap-4 sm:grid-cols-2">

            <div>
              <label className={labelClass}>
                Stock *
              </label>

              <input
                type="number"
                name="stock"
                value={form.stock}
                onChange={handleChange}
                className={inputClass}
                min="0"
                required
              />
            </div>

            <div>
              <label className={labelClass}>
                Category *
              </label>

              <input
                name="category"
                value={form.category}
                onChange={handleChange}
                className={inputClass}
                placeholder="Electronics"
                required
              />
            </div>

          </div>

          {/* THUMBNAIL */}
          <div>
            <label className={labelClass}>
              Thumbnail URL *
            </label>

            <input
              type="url"
              name="thumbnail"
              value={form.thumbnail}
              onChange={handleChange}
              className={inputClass}
              placeholder="https://example.com/image.jpg"
              required
            />

            {form.thumbnail && (
              <div className="mt-3">
                <img
                  src={form.thumbnail}
                  alt="Product preview"
                  className="h-24 w-24 rounded-lg border border-gray-200 object-cover"
                />
              </div>
            )}
          </div>

          {/* ADDITIONAL IMAGES */}
          <div>

            <label className={labelClass}>
              Additional Image URLs
            </label>

            <div className="flex gap-2">

              <input
                type="url"
                value={imageInput}
                onChange={(e) => setImageInput(e.target.value)}
                className={inputClass}
                placeholder="Enter image URL"
              />

              <button
                type="button"
                onClick={addImage}
                className="flex shrink-0 items-center justify-center rounded-lg bg-blue-600 px-4 text-white transition hover:bg-blue-700"
              >
                <FaPlus />
              </button>

            </div>

            {/* IMAGE PREVIEW */}
            <div className="mt-4 flex flex-wrap gap-3">

              {form.images.map((image, index) => (

                <div
                  key={`${image}-${index}`}
                  className="relative"
                >

                  <img
                    src={image}
                    alt={`Product ${index + 1}`}
                    className="h-20 w-20 rounded-lg border border-gray-200 object-cover"
                  />

                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-white shadow transition hover:bg-red-600"
                  >
                    <FaTimes size={11} />
                  </button>

                </div>

              ))}

              {form.images.length === 0 && (
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <FaImage />
                  No additional images
                </div>
              )}

            </div>

          </div>

          {/* FOOTER */}
          <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end">

            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="rounded-lg border border-gray-200 px-5 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <FaSave />

              {loading
                ? "Saving..."
                : product
                ? "Update Product"
                : "Add Product"}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
};

export default ProductModal;
