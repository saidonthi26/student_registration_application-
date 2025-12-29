import React, { useEffect, useState } from "react";
import BASE_URL from "./api";

function Dashboard({ user, onLogout }) {
  const [availableCourses, setAvailableCourses] = useState([]);
  const [selectedCourses, setSelectedCourses] = useState([]);
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [message, setMessage] = useState("");

  // 🔹 Fetch enrolled courses
  useEffect(() => {
    if (!user) return;

    fetch(`${BASE_URL}/students/${user.student_id}/enrolled-courses`)
      .then(res => res.json())
      .then(data => setEnrolledCourses(data))
      .catch(() => setMessage("Failed to load enrolled courses"));
  }, [user]);

  // 🔹 Fetch available courses (ONLY NOT ENROLLED)
  useEffect(() => {
    if (!user) return;

    fetch(`${BASE_URL}/courses/available/${user.student_id}/${user.college_id}`)
      .then(res => res.json())
      .then(data => setAvailableCourses(data))
      .catch(() => setMessage("Failed to load available courses"));
  }, [user]);

  // 🔹 Toggle checkbox using college_course_id
  const toggleCourse = (collegeCourseId) => {
    setSelectedCourses(prev =>
      prev.includes(collegeCourseId)
        ? prev.filter(id => id !== collegeCourseId)
        : [...prev, collegeCourseId]
    );
  };

  // 🔹 Enroll selected courses
  const enrollCourses = async () => {
    if (selectedCourses.length === 0) {
      setMessage("Please select at least one course");
      return;
    }

    try {
      for (let collegeCourseId of selectedCourses) {
        await fetch(`${BASE_URL}/enroll`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            student_id: user.student_id,
            college_course_id: collegeCourseId
          })
        });
      }

      setMessage("Courses enrolled successfully ✅");
      setSelectedCourses([]);

      // 🔹 Refresh available courses
      const availRes = await fetch(
        `${BASE_URL}/courses/available/${user.student_id}/${user.college_id}`
      );
      const availData = await availRes.json();
      setAvailableCourses(availData);

      // 🔹 Refresh enrolled courses
      const enrollRes = await fetch(
        `${BASE_URL}/students/${user.student_id}/enrolled-courses`
      );
      const enrollData = await enrollRes.json();
      setEnrolledCourses(enrollData);

    } catch (err) {
      console.error(err);
      setMessage("Enrollment failed");
    }
  };

  if (!user) return null;

  return (
    <div className="container">
      <div className="card">
        <h3>Dashboard</h3>

        <div className="section">
          <p><b>Name:</b> {user.student_name}</p>
          <p><b>Email:</b> {user.email}</p>
          <p><b>College:</b> {user.college_name}</p>
        </div>

        <div className="section">
          <h4>Enrolled Courses</h4>
          {enrolledCourses.length === 0 ? (
            <p>No courses enrolled</p>
          ) : (
            <ul>
              {enrolledCourses.map((course, index) => (
                <li key={index}>{course.course_name}</li>
              ))}
            </ul>
          )}
        </div>

        <div className="section">
          <h4>Available Courses</h4>

          {availableCourses.length === 0 ? (
            <p>No more courses available</p>
          ) : (
            availableCourses.map(course => (
              <div className="course-item" key={course.college_course_id}>
                <input
                  type="checkbox"
                  checked={selectedCourses.includes(course.college_course_id)}
                  onChange={() =>
                    toggleCourse(course.college_course_id)
                  }
                />
                <span style={{ marginLeft: "8px" }}>
                  {course.course_name}
                </span>
              </div>
            ))
          )}

          {availableCourses.length > 0 && (
            <button onClick={enrollCourses}>
              Enroll Selected Courses
            </button>
          )}
        </div>

        {message && (
          <p className={message.toLowerCase().includes("success") ? "success" : "error"}>
            {message}
          </p>
        )}

        <button
          style={{ background: "#e74c3c", marginTop: "20px" }}
          onClick={onLogout}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Dashboard;
