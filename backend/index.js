const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

const collegeRoutes = require("./routes/colleges");
app.use("/colleges", collegeRoutes);

const courseRoutes = require("./routes/courses");
app.use("/courses", courseRoutes);

const studentRoutes = require("./routes/students");
app.use("/students", studentRoutes);

const enrollmentRoutes = require("./routes/enrollments");
app.use("/enroll", enrollmentRoutes);

const logRoutes = require("./routes/logs");
app.use("/logs", logRoutes);

const authRoutes = require("./routes/auth");
app.use("/login", authRoutes);

const userRoutes = require("./routes/users");
app.use("/", userRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("Backend is running ");
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(` Server running on port ${PORT}`);
});
