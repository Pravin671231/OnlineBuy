
import {
  productFindAll,
  productFindById,
  productFindByCategory,
  productCreate,
  productUpdateById,
  productDeleteById,
  productCount,
} from "./product.repo.js";

import {
  pagination,
  paginationResponse,
} from "../../utils/pagination.js";

// GET ALL PRODUCTS - Home Page WITH PAGINATION
export const getAllProducts = async (page, limit) => {
  const {
    page: currentPage,
    limit: perPage,
  } = pagination(page, limit);

  const { products, totalProducts } = await productFindAll(
    {},
    currentPage,
    perPage
  );

  return {
    products,
    pagination: paginationResponse(
      totalProducts,
      currentPage,
      perPage
    ),
  };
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
  return await productCreate(payload);
};

// UPDATE PRODUCT
export const updateProduct = async (id, payload) => {
  const existingProduct = await productFindById(id);

  if (!existingProduct) {
    throw new Error("Product not found");
  }

  return await productUpdateById(id, payload);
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
