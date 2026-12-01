
import "dotenv/config";
import mongoose from "mongoose";

import Product from "../../src/modules/product/product.model.js";
import productData from "./productData.js";

const productSeeder = async () => {
  try {
    // CONNECT DATABASE
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected successfully");

    // PREPARE BULK OPERATIONS
    const operations = productData.map((product) => ({
      updateOne: {
        filter: {
          sku: product.sku,
        },
        update: {
          $setOnInsert: product,
        },
        upsert: true,
      },
    }));

    // INSERT PRODUCTS WITHOUT DUPLICATES
    const result = await Product.bulkWrite(operations, {
      ordered: false,
    });

    console.log("Product seeder completed successfully");

    console.log({
      totalProducts: productData.length,
      insertedProducts: result.upsertedCount,
      existingProducts: productData.length - result.upsertedCount,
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
