--creates and use database.
CREATE DATABASE student_course_db;
USE student_course_db;

--creates colleges table.
CREATE TABLE colleges (
    college_id INT AUTO_INCREMENT PRIMARY KEY,
    college_name VARCHAR(100) NOT NULL,
    location VARCHAR(100)
);

--creates courses table.
CREATE TABLE courses (
    course_id INT AUTO_INCREMENT PRIMARY KEY,
    course_name VARCHAR(100) NOT NULL,
    duration INT
);

--creates college_courses table.
CREATE TABLE college_courses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    college_id INT NOT NULL,
    course_id INT NOT NULL,
    UNIQUE (college_id, course_id),
    FOREIGN KEY (college_id) REFERENCES colleges(college_id),
    FOREIGN KEY (course_id) REFERENCES courses(course_id)
);

--creates users table.
CREATE TABLE users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL
);

--creates students table.
CREATE TABLE students (
    student_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT UNIQUE,
    student_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    phone VARCHAR(15),
    college_id INT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(user_id),
    FOREIGN KEY (college_id) REFERENCES colleges(college_id)
);

--creates student_courses table.
CREATE TABLE student_courses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT NOT NULL,
    college_course_id INT NOT NULL,
    UNIQUE (student_id, college_course_id),
    FOREIGN KEY (student_id) REFERENCES students(student_id),
    FOREIGN KEY (college_course_id) REFERENCES college_courses(id)
);

--creates logs table to analyse activity of a student.
CREATE TABLE activity_logs (
    log_id INT AUTO_INCREMENT PRIMARY KEY,
    action_type VARCHAR(50) NOT NULL,
    description VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

--trigger to create a log when a new student registers.
DELIMITER $$

CREATE TRIGGER trg_after_student_insert
AFTER INSERT ON students
FOR EACH ROW
BEGIN
    INSERT INTO activity_logs (action_type, description)
    VALUES (
        'STUDENT_REGISTER',
        CONCAT('Student ', NEW.student_name, ' registered with email ', NEW.email)
    );
END$$

DELIMITER ;


--trigger to  create a log when a student enrolls in a course.
DELIMITER $$

CREATE TRIGGER trg_after_enrollment
AFTER INSERT ON student_courses
FOR EACH ROW
BEGIN
    INSERT INTO activity_logs (action_type, description)
    VALUES (
        'COURSE_ENROLL',
        CONCAT(
            'Student ID ',
            NEW.student_id,
            ' enrolled in college_course_id ',
            NEW.college_course_id
        )
    );
END$$

DELIMITER ;





