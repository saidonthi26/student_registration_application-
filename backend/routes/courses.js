const express = require("express");
const router = express.Router();
const db = require("../db");

// GET courses by college id
router.get("/:collegeId", (req, res) => {
  const collegeId = req.params.collegeId;

  const query = `
    SELECT 
      co.course_id,
      co.course_name,
      co.duration
    FROM college_courses cc
    JOIN courses co ON cc.course_id = co.course_id
    WHERE cc.college_id = ?
  `;

  db.query(query, [collegeId], (err, results) => {
    if (err) {
      console.error("Error fetching courses:", err);
      return res.status(500).json({ message: "Database error" });
    }
    res.json(results);
  });
});

// GET - available courses for a student (same college, not enrolled)
// GET available courses for dashboard
router.get("/available/:studentId/:collegeId", (req, res) => {
  const { studentId, collegeId } = req.params;

  const query = `
  SELECT DISTINCT
    cc.id AS college_course_id,
    c.course_name
FROM college_courses cc
JOIN courses c
    ON cc.course_id = c.course_id
WHERE cc.college_id = 9
  AND c.course_id NOT IN (
        SELECT cc.course_id
        FROM student_courses sc
        JOIN college_courses cc
            ON sc.college_course_id = cc.id
        WHERE sc.student_id = 7
  )
  `;

  db.query(query, [collegeId, studentId], (err, results) => {
    if (err) {
      console.error("Available courses error:", err);
      return res.status(500).json({ message: "Database error" });
    }
    res.json(results);
  });
});






module.exports = router;
