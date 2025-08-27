import pool from "../../config/db.js";

// ✅ GET todos with pagination and filtering
export const getTodos = async (req, res) => {
  try {
    const userId = req.user.id;

    // Query params
    const { page = 1, limit = 10, completed } = req.query;

    const offset = (page - 1) * limit;

    // Base query
    let query = "SELECT * FROM todos WHERE user_id = $1";
    const params = [userId];

    // Filter by completed status
    if (completed !== undefined) {
      query += " AND completed = $2";
      params.push(completed === "true"); // convert string to boolean
    }

    // Order and pagination
    query += ` ORDER BY id ASC LIMIT $${params.length + 1} OFFSET $${params.length + 2}`;
    params.push(limit, offset);

    const result = await pool.query(query, params);

    // Count total todos for the user (optional)
    let countQuery = "SELECT COUNT(*) FROM todos WHERE user_id = $1";
    const countParams = [userId];
    if (completed !== undefined) {
      countQuery += " AND completed = $2";
      countParams.push(completed === "true");
    }
    const countResult = await pool.query(countQuery, countParams);
    const total = parseInt(countResult.rows[0].count);

    res.json({
      todos: result.rows,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        totalPages: Math.ceil(total / limit),
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
};
