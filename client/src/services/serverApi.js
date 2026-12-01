import axios from "axios";

const serverApi = axios.create({
  baseURL: import.meta.env.VITE_API_URL_SERVER,
});

serverApi.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default serverApi;


