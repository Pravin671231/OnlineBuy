import { getProfile, loginUser, registerUser } from "./user.service.js";

export const register = async (req, res) => {
  const user = await registerUser(req.body);

  res.status(201).json({
    message: "Registeration successfully",
    data: { user },
  });
};

export const login = async (req, res) => {
  const result = await loginUser(req.body);

  //   console.log("Login result:", result);
  // console.log("role", result.role);

  res.status(200).json({
    message: "Login successfully",
    data:result,
  });
};

export const profile = async (req, res) => {
  const result = await getProfile({
    id: req.user.id,
  });

  res.status(200).json({
    message: "Profile fetched successfully",
    data: {
      user: {
        name: result.user.name,
        email: result.user.email,
        role: result.user.role,
      },
    },
  });
};
