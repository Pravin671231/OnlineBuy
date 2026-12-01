import { configureStore } from "@reduxjs/toolkit";
import productsReducer from "../features/products/productSlice";
import cartReducer from "../features/carts/cartSlice";
import favoriteReducer from "../features/favorites/favoritesSlice";
import authReducer from "../features/auth/authSlice";
import ownProductsReducer from "../features/ownProduct/ownProductSlice"

export const store = configureStore({
  reducer: {
    products: productsReducer,
    carts: cartReducer,
    favorites: favoriteReducer,
    auth: authReducer,
    ownProducts:ownProductsReducer
  },
});
