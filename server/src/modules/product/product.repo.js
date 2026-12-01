import Product from "./product.model.js";


// Get all products
export const productFindAll = async (filter = {}) => {
  return await Product.find(filter).sort({ createdAt: -1 });
};

// Get product by ID
export const productFindById = async (id) => {
  return await Product.findById(id);
};

// Get products by category
export const productFindByCategory = async (categoryName) => {
  return await Product.find({
    category: categoryName,
  });
};

// Create product
export const productCreate = async (payload) => {
  return await Product.create(payload);
};

// Update product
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

// Delete product
export const productDeleteById = async (id) => {
  return await Product.findByIdAndDelete(id);
};

// Count products
export const productCount = async (filter = {}) => {
  return await Product.countDocuments(filter);
};
