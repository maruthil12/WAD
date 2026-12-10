
import React from "react";
import { Clock, MapPin } from "lucide-react";
import "../styles/UpcomingLessons.css";

const lessons = [
  {
    student: "Aarav Sharma",
    instructor: "Rahul Mehta",
    time: "10:00 AM",
    date: "Today",
    vehicle: "Car - KA 03 AB 1234",
    status: "Confirmed",
  },
  {
    student: "Priya Patel",
    instructor: "Sneha Rao",
    time: "11:30 AM",
    date: "Today",
    vehicle: "Bike - KA 05 CD 5678",
    status: "Pending",
  },
  {
    student: "Rohan Kumar",
    instructor: "Amit Verma",
    time: "02:00 PM",
    date: "Tomorrow",
    vehicle: "Car - KA 01 EF 9012",
    status: "Confirmed",
  },
];

function UpcomingLessons() {
  return (
    <section className="upcoming-lessons">
      <div className="lessons-header">
        <div>
          <h2>Upcoming Driving Lessons</h2>
          <p>Keep track of scheduled lessons</p>
        </div>
        <button className="view-all-btn">View All</button>
      </div>

      <div className="lessons-list">
        {lessons.map((lesson, index) => (
          <div className="lesson-item" key={index}>
            <div className="lesson-date">
              <Clock size={18} />
              <span>{lesson.time}</span>
              <small>{lesson.date}</small>
            </div>

            <div className="lesson-details">
              <h3>{lesson.student}</h3>
              <p>Instructor: {lesson.instructor}</p>
              <p className="lesson-vehicle">
                <MapPin size={14} />
                {lesson.vehicle}
              </p>
            </div>

            <span
              className={`lesson-status ${lesson.status.toLowerCase()}`}
            >
              {lesson.status}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default UpcomingLessons;
