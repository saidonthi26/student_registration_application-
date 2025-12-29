const express = require("express");
const router = express.Router();
const db = require("../db");

// get all colleges
router.get("/", (req, res) => {
  const query = "SELECT college_id, college_name, location FROM colleges";

  db.query(query, (err, results) => {
    if (err) {
      console.error("Error fetching colleges:", err);
      return res.status(500).json({ message: "Database error" });
    }
    res.json(results);
  });
});

module.exports = router;
