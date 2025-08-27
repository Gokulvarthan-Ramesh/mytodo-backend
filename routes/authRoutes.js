import express from "express";
import { register, login } from "../controllers/authController.js";
import { checkApiKey } from "../middleware/apiKeyMiddleware.js";

const router = express.Router();

// Apply middleware
router.post("/register", checkApiKey, register);
router.post("/login", checkApiKey, login);

export default router;
