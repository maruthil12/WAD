
import React from "react";
import { TrendingUp } from "lucide-react";
import "../styles/EnrollmentChart.css";

const enrollmentData = [
  { month: "Jan", students: 35 },
  { month: "Feb", students: 48 },
  { month: "Mar", students: 42 },
  { month: "Apr", students: 65 },
  { month: "May", students: 58 },
  { month: "Jun", students: 78 },
  { month: "Jul", students: 90 },
  { month: "Aug", students: 72 },
  { month: "Sep", students: 85 },
  { month: "Oct", students: 105 },
  { month: "Nov", students: 95 },
  { month: "Dec", students: 120 }
];

function EnrollmentChart() {
  const maxStudents = 140;

  return (
    <section className="enrollment-chart">
      <div className="chart-header">
        <div>
          <h3>Student Enrollment Analytics</h3>
          <p>Monthly student registrations</p>
        </div>

        <span className="chart-trend">
          <TrendingUp size={15} />
          +18.5%
        </span>
      </div>

      <div className="chart-area">
        <div className="chart-y-axis">
          {[140, 105, 70, 35, 0].map((value) => (
            <span key={value}>{value}</span>
          ))}
        </div>

        <div className="chart-content">
          <div className="chart-grid">
            {[140, 105, 70, 35, 0].map((value) => (
              <div key={value} className="chart-grid-line"></div>
            ))}
          </div>

          <div className="chart-bars">
            {enrollmentData.map((item) => (
              <div className="chart-bar-group" key={item.month}>
                <div
                  className="chart-bar"
                  style={{
                    height: `${(item.students / maxStudents) * 100}%`
                  }}
                  title={`${item.students} students`}
                ></div>

                <span>{item.month}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default EnrollmentChart;
