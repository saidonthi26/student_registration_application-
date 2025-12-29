-- get all student details with the college they are in.
SELECT 
    s.student_id,
    s.student_name,
    s.email,
    s.phone,
    c.college_name
FROM students s
JOIN colleges c 
    ON s.college_id = c.college_id;

--get all courses from a specified college.
SELECT 
    co.course_id,
    co.course_name,
    co.duration
FROM college_courses cc
JOIN courses co 
    ON cc.course_id = co.course_id
WHERE cc.college_id = 1;

--gets the courses enrolled by a student.
SELECT 
    s.student_name,
    co.course_name
FROM student_courses sc
JOIN students s 
    ON sc.student_id = s.student_id
JOIN college_courses cc 
    ON sc.college_course_id = cc.id
JOIN courses co 
    ON cc.course_id = co.course_id
WHERE s.student_id = 1;

--gets student's college and enrolled courses.
SELECT 
    s.student_name,
    s.email,
    c.college_name,
    co.course_name
FROM students s
JOIN colleges c 
    ON s.college_id = c.college_id
JOIN student_courses sc 
    ON s.student_id = sc.student_id
JOIN college_courses cc 
    ON sc.college_course_id = cc.id
JOIN courses co 
    ON cc.course_id = co.course_id
ORDER BY s.student_name;

--student's who are not enrolled in any course.
SELECT 
    s.student_id,
    s.student_name
FROM students s
LEFT JOIN student_courses sc 
    ON s.student_id = sc.student_id
WHERE sc.student_id IS NULL;

--gets all log-activity.
SELECT 
    log_id,
    action_type,
    description,
    created_at
FROM activity_logs
ORDER BY created_at DESC;

--gets logs for enrollments.
SELECT *
FROM activity_logs
WHERE action_type = 'COURSE_ENROLL'
ORDER BY created_at DESC;

--gets logs for registrations.
SELECT *
FROM activity_logs
WHERE action_type = 'STUDENT_REGISTER'
ORDER BY created_at DESC;
