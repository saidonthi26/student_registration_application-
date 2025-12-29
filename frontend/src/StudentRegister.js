import React, { useEffect, useState } from "react";
import BASE_URL from "./api";

function StudentRegister({ onSuccess }) {
  const [studentName, setStudentName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [collegeId, setCollegeId] = useState("");
  const [colleges, setColleges] = useState([]);
  const [courses, setCourses] = useState([]);
  const [selectedCourses, setSelectedCourses] = useState([]);
  const [message, setMessage] = useState("");

  // Fetch colleges
  useEffect(() => {
    fetch(`${BASE_URL}/colleges`)
      .then(res => res.json())
      .then(data => setColleges(data))
      .catch(() => setMessage("Failed to load colleges"));
  }, []);

  // Fetch courses
  useEffect(() => {
    if (!collegeId) return;

    fetch(`${BASE_URL}/courses/${collegeId}`)
      .then(res => res.json())
      .then(data => setCourses(data))
      .catch(() => setMessage("Failed to load courses"));
  }, [collegeId]);

  const handleCourseChange = (id) => {
    setSelectedCourses(prev =>
      prev.includes(id)
        ? prev.filter(cid => cid !== id)
        : [...prev, id]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!studentName || !email || !collegeId || !password) {
      setMessage("Please fill all required fields");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Passwords do not match");
      return;
    }

    try {
      // 1️⃣ Register user
      const userRes = await fetch(`${BASE_URL}/register-user`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      if (!userRes.ok) {
        const err = await userRes.json();
        setMessage(err.message || "User registration failed");
        return;
      }

      // 2️⃣ Register student
      const studentRes = await fetch(`${BASE_URL}/students`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          student_name: studentName,
          email,
          phone,
          college_id: collegeId
        })
      });

      const studentData = await studentRes.json();
      if (!studentRes.ok) {
        setMessage(studentData.message || "Student registration failed");
        return;
      }

      const studentId = studentData.student_id;

      // 3️⃣ Enroll courses
      for (let ccId of selectedCourses) {
        await fetch(`${BASE_URL}/enroll`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            student_id: studentId,
            college_course_id: ccId
          })
        });
      }

      setMessage("Registration successful. Please login.");

      // Reset
      setStudentName("");
      setEmail("");
      setPhone("");
      setPassword("");
      setConfirmPassword("");
      setCollegeId("");
      setCourses([]);
      setSelectedCourses([]);

      if (onSuccess) onSuccess();

    } catch (err) {
      console.error(err);
      setMessage("Server error");
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h3>New User Registration</h3>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name *</label>
            <input value={studentName} onChange={e => setStudentName(e.target.value)} />
          </div>

          <div className="form-group">
            <label>Email *</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} />
          </div>

          <div className="form-group">
            <label>Phone</label>
            <input value={phone} onChange={e => setPhone(e.target.value)} />
          </div>

          <div className="form-group">
            <label>Password *</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} />
          </div>

          <div className="form-group">
            <label>Confirm Password *</label>
            <input type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} />
          </div>

          <div className="form-group">
            <label>College *</label>
            <select value={collegeId} onChange={e => setCollegeId(e.target.value)}>
              <option value="">Select College</option>
              {colleges.map(col => (
                <option key={col.college_id} value={col.college_id}>
                  {col.college_name}
                </option>
              ))}
            </select>
          </div>

          {courses.length > 0 && (
            <div className="form-group course-list">
              <label>Courses</label>
              {courses.map(course => {
                // ✅ normalize ID safely
                const courseId = course.college_course_id ?? course.course_id;

                return (
                  <div className="course-item" key={courseId}>
                    <input
                      type="checkbox"
                      checked={selectedCourses.includes(courseId)}
                      onChange={() => handleCourseChange(courseId)}
                    />
                    <span style={{ marginLeft: 8 }}>{course.course_name}</span>
                  </div>
                );
              })}
            </div>
          )}

          <button type="submit">Register</button>
        </form>

        {message && (
          <p className={message.toLowerCase().includes("success") ? "success" : "error"}>
            {message}
          </p>
        )}
      </div>
    </div>
  );
}

export default StudentRegister;
