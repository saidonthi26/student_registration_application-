const express = require("express");
const router = express.Router();
const db = require("../db");

// POST - login (enhanced)
router.post("/", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password required" });
  }

  const query = `
    SELECT 
      u.user_id,
      s.student_id,
      s.student_name,
      s.email,
      s.college_id,
      c.college_name,
      GROUP_CONCAT(co.course_name SEPARATOR ', ') AS enrolled_courses
    FROM users u
    JOIN students s ON u.email = s.email
    JOIN colleges c ON s.college_id = c.college_id
    LEFT JOIN student_courses sc ON s.student_id = sc.student_id
    LEFT JOIN courses co ON sc.college_course_id = co.course_id
    WHERE u.email = ? AND u.password = ?
    GROUP BY 
      u.user_id, s.student_id, s.student_name, s.email, s.college_id, c.college_name
  `;

  db.query(query, [email, password], (err, results) => {
    if (err) {
      console.error("Login error:", err.sqlMessage);
      return res.status(500).json({ message: "Database error" });
    }
    // if (err) {
    // console.error("MySQL Error:", err.sqlMessage);
    // return res.status(500).json({
    // message: "Database error",
    // error: err.sqlMessage
    // });
    // }


    if (results.length === 0) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const user = results[0];

    res.json({
      message: "Login successful",
      user: {
        user_id: user.user_id,
        student_id: user.student_id,
        student_name: user.student_name,
        email: user.email,
        college_id: user.college_id,
        college_name: user.college_name,
        enrolled_courses: user.enrolled_courses
          ? user.enrolled_courses.split(", ")
          : []
      }
    });
  });
});

module.exports = router;
