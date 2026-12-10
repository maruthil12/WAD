# Driving School Management System

## 1. Project Overview

The Driving School Management System is a web-based application designed to manage driving school activities digitally. It helps organize student information, instructor details, driving lessons, schedules, payments, and driving sessions.

## 2. Technologies Used

- Frontend: Web technologies
- Backend: Node.js and Express.js
- Database: Supabase (PostgreSQL)

## 3. Project Structure

```text
WAD/
├── client/
├── server/
├── database/
│   └── schema.sql
└── README.md
```

## 4. Database Management

The project uses Supabase PostgreSQL as its database.

The database contains the following tables:

- students
- instructors
- lessons
- schedules
- payments
- driving_sessions

## 5. Driving Sessions Table

The `driving_sessions` table stores driving session information.

It includes:
- Session ID
- Student name and phone number
- Instructor name
- Lesson type
- Schedule date
- Time slot
- Fee amount
- Payment status
- Lesson status
- Created timestamp

## 6. Supabase Configuration

1. Create a Supabase project.
2. Open the SQL Editor.
3. Execute the SQL commands from `database/schema.sql`.
4. Verify the tables using the Supabase Table Editor.
5. Configure the Supabase project credentials securely in the backend environment.

## 7. Sample Database Records

The database contains:
- 8 existing student records.
- 6 sample driving session records.

## 8. Project Team

This project is developed as part of a Web Application Development assignment.

## 9. Conclusion

The Driving School Management System provides a centralized way to organize driving school records and manage its major activities using a web application and a PostgreSQL database.
