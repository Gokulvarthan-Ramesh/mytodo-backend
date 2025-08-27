// todoRoutes.js
import express from "express";

import { checkApiKey } from "../middleware/apiKeyMiddleware.js";
import { verifyToken } from "../middleware/authMiddleware.js";
import { getTodos } from "../controllers/todos/getTodos.js";
import { addTodo } from "../controllers/todos/addTodo.js";
import { updateTodo } from "../controllers/todos/updateTodo.js";
import { deleteTodo } from "../controllers/todos/deleteTodo.js";

const router = express.Router();

// Root route
router.get("/", (req, res) => {
  res.send("✅ To-Do API is running! Use /api/todos");
});

// CRUD routes (protected with API key)
router.get("/todos", checkApiKey, verifyToken, getTodos);
router.post("/todos", checkApiKey, verifyToken, addTodo);
router.put("/todos/:id", checkApiKey, verifyToken, updateTodo);
router.delete("/todos/:id", checkApiKey, verifyToken, deleteTodo);

export default router;
