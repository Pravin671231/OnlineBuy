import serverApi from "./serverApi";

export const getProducts = async (page = 1, limit = 10) => {
  const response = await serverApi.get("/product");

  return response.data.data;
};

export const addProduct = async (payload) => {
  const response = await serverApi.post("/product", payload);
  return response.data;
};

export const updateProduct = async (id, payload) => {
  const response = await serverApi.put(`/product/${id}`, payload);
  return response.data;
};

export const deleteProduct = async (id) => {
  const response = await serverApi.delete(`/product/${id}`);
  return response.data;
};
