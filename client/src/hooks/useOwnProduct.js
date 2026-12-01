import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  fetchProducts,
  createProduct,
  editProduct,
  removeProduct,
} from "../features/ownProduct/ownProductThunk";

import {
  clearProductError,
  clearProductSuccess,
} from "../features/ownProduct/ownProductSlice";

const useOwnProduct = () => {
  const dispatch = useDispatch();

  const { products, pagination, loading, error, success } = useSelector(
    (state) => state.ownProducts,
  );

  const getAllProducts = useCallback(
    (page = 1, limit = 10) => dispatch(fetchProducts()),
    [dispatch],
  );

  const addNewProduct = useCallback(
    (payload) => {
      console.log("payload add", JSON.stringify(payload));
      return dispatch(createProduct(payload));
    },
    [dispatch],
  );

  const updateExistingProduct = useCallback(
    (id, payload) => {
      console.log("payload update", JSON.stringify(payload));
      return dispatch(editProduct({ id, payload }));
    },
    [dispatch],
  );

  const deleteExistingProduct = useCallback(
    (id) => dispatch(removeProduct(id)),
    [dispatch],
  );

  const resetError = useCallback(
    () => dispatch(clearProductError()),
    [dispatch],
  );

  const resetSuccess = useCallback(
    () => dispatch(clearProductSuccess()),
    [dispatch],
  );

  return {
    products,
    pagination,
    loading,
    error,
    success,
    getAllProducts,
    addNewProduct,
    updateExistingProduct,
    deleteExistingProduct,
    resetError,
    resetSuccess,
  };
};

export default useOwnProduct;
