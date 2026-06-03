import express from "express";
import dotenv from "dotenv";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./config/swagger";
import authRoutes from "./routes/authRoutes";
import blogRoutes from "./routes/blogRoutes";
import { connectDB } from "./config/database";
import morgan from "morgan";
import cors from "cors";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

const port = 3000;

app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use("/api/auth", authRoutes);
app.use("/api/blogs", blogRoutes);
app.listen(port, () => {
  console.log(`Server is running on port at http://localhost:${port}`);
});

connectDB().catch((err) => {
  console.log(err);
});
