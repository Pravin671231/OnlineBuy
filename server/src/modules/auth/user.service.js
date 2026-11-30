import genarateToken from "../../utils/genarateToken.js";
import { comparePassword, hashedPassword } from "../../utils/password.js";
import { createUser, findByEmail, findById } from "./user.repo.js";

export const registerUser = async (data) => {
  const { name, email, password } = data;
  const exiting = await findByEmail(email);

  if (exiting) {
    throw new Error("already used");
  }

  const hashed = await hashedPassword(password);
  const user = await createUser({
    name,
    email,
    password: hashed,
  });
  return { id: user._id, name: user.name, email: user.email };
};

export const loginUser = async ({ email, password }) => {
  const user = await findByEmail(email);

  if (!user) {
    throw new Error("Invalid email or password");
  }

  const isMatch = await comparePassword(password, user.password);

  if (!isMatch) {
    throw new Error("Invalid email or password");
  }

  const token = genarateToken(user._id);

  // console.log("Generated token:", token);

  return {
    name: user.name,
    email: user.email,
    token: token,
  };
};

export const getProfile = async (data) => {
  const { id } = data;
  const user = await findById(id);

  if (!user) {
    throw new Error("user not found");
  }

  return { user };
};
