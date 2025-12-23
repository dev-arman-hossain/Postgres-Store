import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import cors from "cors";
import dotenv from "dotenv";
import productRoutes from "./src/routes/productRoutes.js";
import { initializeDB } from "./src/config/db.js";
import arcjectMiddleware from "./src/middleware/arcjet.middleware.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
initializeDB()
  .then(() => console.log("Database initialized"))
  .catch((err) => console.error("Database initialization failed:", err));

app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());
app.use(cors());
app.use(arcjectMiddleware())

app.use("/api/products", productRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
