import pool from "../../config/db.js";

/**
 * DELETE /todos/:id
 * Deletes a todo item for the logged-in user.
 */
export const deleteTodo = async (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;

  if (!id) {
    return res.status(400).json({ error: "Todo ID is required" });
  }

  try {
    // Delete the todo
    const result = await pool.query(
      "DELETE FROM todos WHERE id = $1 AND user_id = $2 RETURNING *",
      [id, userId]
    );

    if (result.rows.length === 0) {
      return res
        .status(404)
        .json({ error: "Todo not found or not authorized" });
    }

    console.log(`✅ Todo ID ${id} deleted by User ID ${userId}`);

    res.json({
      message: "Todo deleted successfully",
      todo: result.rows[0],
    });
  } catch (err) {
    console.error("❌ Error deleting todo:", err.message);
    res.status(500).json({ error: "Database error" });
  }
};
