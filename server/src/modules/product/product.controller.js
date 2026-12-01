import sendResponse from "../../utils/sendResponse.js";
import {
  getAllProducts,
  getProductById,
  //   getProductsByCategory,
  createProduct,
  updateProduct,
  deleteProduct,
} from "./product.service.js";

// GET ALL PRODUCTS
export const getAllProductsController = async (req, res) => {
  try {
    const products = await getAllProducts();

    return sendResponse(
      res,
      200,
      true,
      "Products fetched successfully",
      products,
    );
  } catch (error) {
    return sendResponse(res, 500, false, error.message);
  }
};

// GET PRODUCT BY ID
export const getProductByIdController = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await getProductById(id);

    return sendResponse(
      res,
      200,
      true,
      "Product fetched successfully",
      product,
    );
  } catch (error) {
    return sendResponse(
      res,
      error.message === "Product not found" ? 404 : 500,
      false,
      error.message,
    );
  }
};

// GET PRODUCTS BY CATEGORY
// export const getProductsByCategoryController = async (req, res) => {
//   try {
//     const { categoryName } = req.params;

//     const products = await getProductsByCategory(categoryName);

//     return sendResponse(
//       res,
//       200,
//       true,
//       "Category products fetched successfully",
//       products
//     );
//   } catch (error) {
//     return sendResponse(
//       res,
//       500,
//       false,
//       error.message
//     );
//   }
// };

// CREATE PRODUCT
export const createProductController = async (req, res) => {
  try {
    const product = await createProduct(req.body);

    return sendResponse(
      res,
      201,
      true,
      "Product created successfully",
      product,
    );
  } catch (error) {
    return sendResponse(res, 400, false, error.message);
  }
};

// UPDATE PRODUCT
export const updateProductController = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await updateProduct(id, req.body);

    return sendResponse(
      res,
      200,
      true,
      "Product updated successfully",
      product,
    );
  } catch (error) {
    return sendResponse(
      res,
      error.message === "Product not found" ? 404 : 400,
      false,
      error.message,
    );
  }
};

// DELETE PRODUCT
export const deleteProductController = async (req, res) => {
  try {
    const { id } = req.params;
    await deleteProduct(id);

    return sendResponse(res, 200, true, "Product deleted successfully", null);
  } catch (error) {
    return sendResponse(
      res,
      error.message === "Product not found" ? 404 : 500,
      false,
      error.message,
    );
  }
};
