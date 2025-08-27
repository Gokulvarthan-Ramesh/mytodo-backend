import pool from "../../config/db.js";

export const updateTodo = async (req, res) => {
  const { id } = req.params;
  const { task, completed, priority, due_date, category, notify } = req.body;
  const userId = req.user.id;

  try {
    const result = await pool.query(
      `UPDATE todos
       SET task       = COALESCE($1, task),
           completed  = COALESCE($2, completed),
           priority   = COALESCE($3, priority),
           due_date   = COALESCE($4, due_date),
           category   = COALESCE($5, category),
           notify     = COALESCE($6, notify),
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $7 AND user_id = $8
       RETURNING *`,
      [task, completed, priority, due_date, category, notify, id, userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Todo not found or not authorized" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
};
