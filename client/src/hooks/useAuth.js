import { useDispatch, useSelector } from "react-redux";
import {
  getProfile,
  loginUser,
  logoutUser,
  registerUser,
} from "../features/auth/authThunk";

export const useAuth = () => {
  const dispatch = useDispatch();
  const { loading, error, data } = useSelector((state) => state.auth);

  const register = (formData) => {
    return dispatch(registerUser(formData)).unwrap();
  };

  const login = (formData) => {
    return dispatch(loginUser(formData)).unwrap();
  };

  const profile = () => {
    return dispatch(getProfile()).unwrap();
  };

  const logout = () => {
    return dispatch(logoutUser()).unwrap();
  };

  return { loading, error, data, register, login, profile, logout };
};
