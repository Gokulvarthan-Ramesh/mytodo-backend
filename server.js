import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import todoRoutes from "./routes/todoRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import { checkApiKey } from "./middleware/apiKeyMiddleware.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Protect routes with API key
app.use("/api", checkApiKey);

// Routes
app.use("/api/todos", todoRoutes);
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("API is running 🚀");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
