const express = require("express");
const router = express.Router();
const db = require("../db");

// POST - enroll student into course
router.post("/", (req, res) => {
  const { student_id, college_course_id } = req.body;

  if (!student_id || !college_course_id) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  const query = `
    INSERT INTO student_courses (student_id, college_course_id)
    VALUES (?, ?)
  `;

  db.query(query, [student_id, college_course_id], (err) => {
    if (err) {
      return res.status(500).json({ message: "Database error" });
    }
    res.json({ message: "Enrollment successful" });
  });
});



module.exports = router;
