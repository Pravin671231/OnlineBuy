import dotenv from "dotenv";
dotenv.config();
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "../modules/auth/user.model.js";
const adminSeeder = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    // Remove previous admin data
    await User.deleteMany({ email: "admin@gmail.com" });

    const adminData = {
      name: "Super Admin",
      email: "admin@gmail.com",
      password: "123456",
      role: "admin",
    //   isActive: true,
    };

    // Hash password
    adminData.password = await bcrypt.hash(
      adminData.password,
      10
    );

    // Create new admin
    await User.create(adminData);

    console.log("Previous admin deleted");
    console.log("New admin created successfully");

  } catch (error) {
    console.log("Admin seeder error:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

adminSeeder();
