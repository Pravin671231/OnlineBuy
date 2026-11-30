import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import globalErrorHandler from "./middlewares/globalErrorHandler.js";
dotenv.config();
const app = express();

app.use(express.json());
connectDB();
app.use(cors());

app.use("/api/health", (req, res) => {
  res.send("health server is running");
});

const port = process.env.PORT;

// global error handler
app.use(globalErrorHandler);

app.listen(port, () => {
  console.log(`Server running port: ${port}`);
});
