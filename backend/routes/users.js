const express = require("express");
const router = express.Router();
const db = require("../db");

// POST - register user (email & password)
router.post("/register-user", (req, res) => {
  const { email, password } = req.body;

  console.log("REGISTER USER:", req.body);

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password required" });
  }

  const query = `
    INSERT INTO users (email, password)
    VALUES (?, ?)
  `;

  db.query(query, [email, password], (err, result) => {
    if (err) {
      console.error("User registration error:", err);

      // duplicate email
      if (err.code === "ER_DUP_ENTRY") {
        return res.status(409).json({
          message: "Email already registered"
        });
      }

      return res.status(500).json({ message: "Database error" });
    }

    res.status(201).json({
      message: "User registered successfully",
      user_id: result.insertId
    });
  });
});

module.exports = router;
