import pool from "../../config/db.js";

export const addTodo = async (req, res) => {
  const { task, priority = "Medium", due_date = null, category = null, notify = false } = req.body;
  const userId = req.user?.id;

  if (!task) return res.status(400).json({ error: "Task is required" });
  if (!userId) return res.status(400).json({ error: "User not found" });

  // Optional: Validate priority
  const allowedPriorities = ["Low", "Medium", "High"];
  if (!allowedPriorities.includes(priority)) {
    return res.status(400).json({ error: "Priority must be Low, Medium, or High" });
  }

  try {
    const result = await pool.query(
      `INSERT INTO todos (user_id, task, priority, due_date, category, notify) 
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [userId, task, priority, due_date, category, notify]
    );

    res.status(201).json({ message: "Todo created successfully", todo: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
};
