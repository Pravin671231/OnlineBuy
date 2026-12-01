import { createAsyncThunk } from "@reduxjs/toolkit";
import { loginAPI, profileAPI, registerAPI } from "../../services/authService";

export const registerUser = createAsyncThunk(
  "auth/register",
  async (formData, { rejectWithValue }) => {
    try {
      const data = await registerAPI(formData);

      console.log("data Thunk", data);

      return data;
    } catch (error) {
      console.log("Register API Error:", error.response?.data);

      return rejectWithValue(
        error.response?.data?.message ||
          error.response?.data?.error ||
          error.message,
      );
    }
  },
);

export const loginUser = createAsyncThunk(
  "auth/login",
  async (formData, { rejectWithValue }) => {
    try {
      const data = await loginAPI(formData);
      console.log("thunk login", data);

      localStorage.setItem("token", data.data.token);
      console.log("token", data.data.token);

      return data;
    } catch (error) {
      rejectWithValue(error.response?.data.error || error?.message);
    }
  },
);

export const getProfile = createAsyncThunk(
  "auth/profile",
  async (_, { rejectWithValue }) => {
    try {
      const data = await profileAPI();
      console.log("Thunk profile", data.data.user);
      return data.data.user;
    } catch (error) {
      rejectWithValue(error.response?.data.error || error?.message);
    }
  },
);

export const logoutUser = createAsyncThunk(
  "auth/logout",
  async (_, { rejectWithValue }) => {
    try {
      localStorage.removeItem("token");
    } catch (error) {
      rejectWithValue(error.response?.data.error || error?.message);
    }
  },
);
