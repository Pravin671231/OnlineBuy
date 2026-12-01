import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import globalErrorHandler from "./middlewares/globalErrorHandler.js";
import authRoutes from "./modules/auth/auth.route.js";
import productRoutes from "./modules/product/product.routes.js";
dotenv.config();
const app = express();

app.use(express.json());
connectDB();
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  }),
);

app.use("/api/health", (req, res) => {
  res.send("health server is running");
});

app.use("/api/auth", authRoutes);
app.use("/api/product", productRoutes);

const port = process.env.PORT;

// global error handler
app.use(globalErrorHandler);

app.listen(port, () => {
  console.log(`Server running port: ${port}`);
});
