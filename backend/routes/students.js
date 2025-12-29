const express = require("express");
const router = express.Router();
const db = require("../db");

// POST - register a new student
router.post("/", (req, res) => {
  const { student_name, email, phone, college_id } = req.body;

  // Basic validation
  if (!student_name || !email || !college_id) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  const query = `
    INSERT INTO students (student_name, email, phone, college_id)
    VALUES (?, ?, ?, ?)
  `;

  db.query(query, [student_name, email, phone, college_id], (err, result) => {
    if (err) {
      console.error("Error inserting student:", err);

      // duplicate email error
      if (err.code === "ER_DUP_ENTRY") {
        return res.status(409).json({ message: "Email already exists" });
      }

      return res.status(500).json({ message: "Database error" });
    }

    res.status(201).json({
      message: "Student registered successfully",
      student_id: result.insertId
    });
  });
});

// GET - list all students with college
router.get("/", (req, res) => {
  const query = `
    SELECT 
      s.student_id,
      s.student_name,
      s.email,
      s.phone,
      c.college_name
    FROM students s
    JOIN colleges c ON s.college_id = c.college_id
    ORDER BY s.student_name
  `;

  db.query(query, (err, results) => {
    if (err) {
      console.error("Error fetching students:", err);
      return res.status(500).json({ message: "Database error" });
    }
    res.json(results);
  });
});

// GET - list students with enrolled courses
router.get("/with-courses", (req, res) => {
  const query = `
    SELECT 
      s.student_id,
      s.student_name,
      s.email,
      c.college_name,
      GROUP_CONCAT(co.course_name SEPARATOR ', ') AS courses
    FROM students s
    JOIN colleges c 
        ON s.college_id = c.college_id
    LEFT JOIN student_courses sc 
        ON s.student_id = sc.student_id
    LEFT JOIN courses co 
        ON sc.college_course_id = co.course_id
    GROUP BY s.student_id, s.student_name, s.email, c.college_name
    ORDER BY s.student_name;
  `;

  db.query(query, (err, results) => {
// if (err) {
//   console.error("MySQL Error:", err.sqlMessage);
//   return res.status(500).json({
//     message: "Database error",
//     error: err.sqlMessage
//     });
//     }
if (err) {
console.error("Error fetching students with courses:", err);
return res.status(500).json({ message: "Database error" });
}


    res.json(results);
  });
});

// GET enrolled courses for a student
router.get("/:studentId/enrolled-courses", (req, res) => {
  const { studentId } = req.params;

  const query = `
    SELECT c.course_name
    FROM student_courses sc
    JOIN college_courses cc ON sc.college_course_id = cc.id
    JOIN courses c ON cc.course_id = c.course_id
    WHERE sc.student_id = ?
  `;

  db.query(query, [studentId], (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Database error" });
    }
    res.json(results);
  });
});






module.exports = router;
