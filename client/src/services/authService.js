import serverApi from "./serverApi";

export const registerAPI = async (formData) => {
  const res = await serverApi.post("/auth/register", formData);
  return res.data;
};
export const loginAPI = async (formData) => {
  const res = await serverApi.post("/auth/login", formData);
  console.log("service res",res.data);
  
  return res.data;
};
export const profileAPI = async () => {
  const res = await serverApi.get("/auth/profile");
  console.log("PROFILE API RESPONSE:", res.data);
  return res.data;
};
