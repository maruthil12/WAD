
import React from "react";
import { MoreHorizontal } from "lucide-react";
import "../styles/RecentStudents.css";

const students = [
  {
    id: "DS001",
    name: "Aarav Sharma",
    email: "aarav@gmail.com",
    course: "Four Wheeler",
    date: "10 Dec 2026",
    status: "Active"
  },
  {
    id: "DS002",
    name: "Priya Patel",
    email: "priya@gmail.com",
    course: "Two Wheeler",
    date: "09 Dec 2026",
    status: "Pending"
  },
  {
    id: "DS003",
    name: "Rahul Verma",
    email: "rahul@gmail.com",
    course: "Four Wheeler",
    date: "08 Dec 2026",
    status: "Completed"
  },
  {
    id: "DS004",
    name: "Sneha Reddy",
    email: "sneha@gmail.com",
    course: "Two Wheeler",
    date: "07 Dec 2026",
    status: "Active"
  }
];

function RecentStudents() {
  return (
    <section className="recent-students">
      <div className="recent-header">
        <div>
          <h3>Recent Student Registrations</h3>
          <p>Latest enrolled students</p>
        </div>

        <button className="view-all-btn">View All</button>
      </div>

      <div className="students-table-wrapper">
        <table className="students-table">
          <thead>
            <tr>
              <th>Student</th>
              <th>Course</th>
              <th>Enrollment Date</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>
                  <div className="student-info">
                    <div className="student-avatar">
                      {student.name.charAt(0)}
                    </div>

                    <div>
                      <strong>{student.name}</strong>
                      <span>{student.email}</span>
                    </div>
                  </div>
                </td>

                <td>{student.course}</td>
                <td>{student.date}</td>

                <td>
                  <span className={`student-status ${student.status.toLowerCase()}`}>
                    {student.status}
                  </span>
                </td>

                <td>
                  <button className="student-more-btn" aria-label={`More options for ${student.name}`}>
                    <MoreHorizontal size={19} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default RecentStudents;
