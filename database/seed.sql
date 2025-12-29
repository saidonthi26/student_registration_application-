INSERT INTO students (student_name, email, phone, college_id)
VALUES ('Sai Donthi', 'sai@gmail.com', '9876543210', 1);

INSERT INTO colleges (college_name, location)
VALUES ('ABC College', 'Hyderabad'), ('XYZ College', 'Bangalore');

INSERT INTO courses (course_name, duration)
VALUES ('Java', 6), ('Python', 4);

INSERT INTO college_courses (college_id, course_id)
VALUES (1,1), (1,2), (2,1);


INSERT INTO student_courses (student_id, college_course_id)
VALUES (2, 1);