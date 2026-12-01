import { createSlice } from "@reduxjs/toolkit";
import { createProduct, editProduct, fetchProducts, removeProduct } from "./ownProductThunk";

const initialState = {
  products: [],
  pagination: {
    totalProducts: 0,
    currentPage: 1,
    limit: 10,
    totalPages: 0,
  },
  loading: false,
  error: null,
  success: false,
};

const ownProductSlice = createSlice({
  name: "ownProducts",
  initialState,
  reducers: {
    clearProductError: (state) => {
      state.error = null;
    },
    clearProductSuccess: (state) => {
      state.success = false;
    },
  },

  extraReducers: (builder) => {
    builder

      // FETCH PRODUCTS
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;

        state.products = action.payload.products;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ADD PRODUCT
      .addCase(createProduct.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(createProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;

        const product = action.payload.data || action.payload;

        state.products.unshift(product);
        state.pagination.totalProducts += 1;
      })
      .addCase(createProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // UPDATE PRODUCT
      .addCase(editProduct.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(editProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;

        const product = action.payload.data || action.payload;

        const index = state.products.findIndex(
          (item) => item._id === product._id
        );

        if (index !== -1) {
          state.products[index] = product;
        }
      })
      .addCase(editProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // DELETE PRODUCT
      .addCase(removeProduct.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(removeProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;

        state.products = state.products.filter(
          (item) => item._id !== action.payload.id
        );

        state.pagination.totalProducts -= 1;
      })
      .addCase(removeProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const {
  clearProductError,
  clearProductSuccess,
} = ownProductSlice.actions;

export default ownProductSlice.reducer;