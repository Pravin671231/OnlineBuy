import "dotenv/config";
import mongoose from "mongoose";

import Product from "../../src/modules/product/product.model.js";
import productData from "./productData.js";

const productSeeder = async () => {
  try {
    // CONNECT DATABASE
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected successfully");

    // DELETE ALL EXISTING PRODUCTS
    await Product.deleteMany({});

    console.log("Previous products deleted successfully");

    // INSERT NEW PRODUCTS
    const result = await Product.insertMany(productData);

    console.log("Product seeder completed successfully");

    console.log({
      totalProducts: productData.length,
      insertedProducts: result.length,
    });

  } catch (error) {
    console.error("Product seeder failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
    console.log("MongoDB disconnected");
  }
};

productSeeder();