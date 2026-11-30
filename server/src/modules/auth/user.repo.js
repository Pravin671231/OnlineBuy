import User from "./user.model.js";

export const findByEmail = async (email) => {
  return User.findOne({ email }).select("+password");
};

export const createUser = async (data) => {
  return User.create(data);
};

export const findById = async (id) => {
  return User.findById(id);
};
