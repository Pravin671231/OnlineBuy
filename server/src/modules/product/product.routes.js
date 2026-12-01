import express from "express";

import {
  getAllProductsController,
  getProductByIdController,
  //   getProductsByCategoryController,
  createProductController,
  updateProductController,
  deleteProductController,
} from "./product.controller.js";
import { adminMiddleware } from "../../middlewares/adminMiddleware.js";

const router = express.Router();

// GET ALL PRODUCTS - Home Page
router.get("/", getAllProductsController);

// GET PRODUCTS BY CATEGORY
// router.get(
//   "/category/:categoryName",
//   getProductsByCategoryController
// );

// GET PRODUCT BY ID - Product Details
router.get("/:id", getProductByIdController);

// CREATE PRODUCT
router.post("/", adminMiddleware, createProductController);

// UPDATE PRODUCT
router.put("/:id", adminMiddleware, updateProductController);

// DELETE PRODUCT
router.delete("/:id", adminMiddleware, deleteProductController);

export default router;
