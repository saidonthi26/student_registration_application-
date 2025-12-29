const express = require("express");
const router = express.Router();
const db = require("../db");

// GET - activity logs
router.get("/", (req, res) => {
  const query = `
    SELECT 
      log_id,
      action_type,
      description,
      created_at
    FROM activity_logs
    ORDER BY created_at DESC
  `;

  db.query(query, (err, results) => {
    if (err) {
      console.error("Error fetching logs:", err);
      return res.status(500).json({ message: "Database error" });
    }

    res.json(results);
  });
});

module.exports = router;
