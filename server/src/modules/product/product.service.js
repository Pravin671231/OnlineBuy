
import {
  productFindAll,
  productFindById,
  productFindByCategory,
  productCreate,
  productUpdateById,
  productDeleteById,
  productCount,

} from "./product.repo.js";

// GET ALL PRODUCTS - Home Page
export const getAllProducts = async () => {
  const products = await productFindAll();

  return products;
};

// GET PRODUCT BY ID - Product Details
export const getProductById = async (id) => {
  const product = await productFindById(id);

  if (!product) {
    throw new Error("Product not found");
  }

  return product;
};

// GET PRODUCTS BY CATEGORY
export const getProductsByCategory = async (categoryName) => {
  const products = await productFindByCategory(categoryName);

  return products;
};

// CREATE PRODUCT
export const createProduct = async (payload) => {
  const product = await productCreate(payload);

  return product;
};

// UPDATE PRODUCT
export const updateProduct = async (id, payload) => {
  const existingProduct = await productFindById(id);

  if (!existingProduct) {
    throw new Error("Product not found");
  }

  const updatedProduct = await productUpdateById(id, payload);

  return updatedProduct;
};

// DELETE PRODUCT
export const deleteProduct = async (id) => {
  const product = await productDeleteById(id);

  if (!product) {
    throw new Error("Product not found");
  }

  return product;
};

// COUNT ALL PRODUCTS - Dashboard
export const getProductCount = async () => {
  return await productCount();
};

// COUNT PRODUCTS BY CATEGORY
// export const getProductCountByCategory = async (categoryName) => {
//   return await productCountByCategory(categoryName);
// };

// SEARCH PRODUCTS
// export const searchProducts = async (searchTerm) => {
//   if (!searchTerm || !searchTerm.trim()) {
//     throw new Error("Search term is required");
//   }

//   const products = await productSearch(searchTerm.trim());

//   return products;
// };

// GET LATEST PRODUCTS
// export const getLatestProducts = async (limit = 10) => {
//   return await productFindLatest(limit);
// };
