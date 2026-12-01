
import { pagination } from "../../utils/pagination.js";
import Product from "./product.model.js";

// GET ALL PRODUCTS WITH OPTIONAL PAGINATION
export const productFindAll = async (filter = {}, page = null, limit = null) => {

  // Without pagination
  if (page === null && limit === null) {
    return await Product.find(filter).sort({ createdAt: -1 });
  }

  // With pagination
  const { skip, limit: perPage } = pagination(page, limit);

  const [products, totalProducts] = await Promise.all([
    Product.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(perPage),

    Product.countDocuments(filter),
  ]);

  return {
    products,
    totalProducts,
  };
};

// GET PRODUCT BY ID
export const productFindById = async (id) => {
  return await Product.findById(id);
};

// GET PRODUCTS BY CATEGORY
export const productFindByCategory = async (categoryName) => {
  return await Product.find({
    category: categoryName,
  });
};

// CREATE PRODUCT
export const productCreate = async (payload) => {
  return await Product.create(payload);
};

// UPDATE PRODUCT
export const productUpdateById = async (id, payload) => {
  return await Product.findByIdAndUpdate(
    id,
    payload,
    {
      new: true,
      runValidators: true,
    }
  );
};

// DELETE PRODUCT
export const productDeleteById = async (id) => {
  return await Product.findByIdAndDelete(id);
};

// COUNT PRODUCTS
export const productCount = async (filter = {}) => {
  return await Product.countDocuments(filter);
};
