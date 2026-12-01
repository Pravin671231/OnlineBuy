import { createAsyncThunk } from "@reduxjs/toolkit";
import { addProduct, deleteProduct, getProducts, updateProduct } from "../../services/ownProductService"

// GET PRODUCTS
export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async (_, { rejectWithValue }) => {
    try {
      const response = await getProducts();
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  },
);

// ADD PRODUCT
export const createProduct = createAsyncThunk(
  "products/createProduct",
  async (payload, { rejectWithValue }) => {
    try {
      const response = await addProduct(payload);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  },
);

// UPDATE PRODUCT
export const editProduct = createAsyncThunk(
  "products/editProduct",
  async ({ id, payload }, { rejectWithValue }) => {
    try {
      const response = await updateProduct(id, payload);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  },
);

// DELETE PRODUCT
export const removeProduct = createAsyncThunk(
  "products/removeProduct",
  async (id, { rejectWithValue }) => {
    try {
      const response = await deleteProduct(id);
      return { id, response };
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  },
);
