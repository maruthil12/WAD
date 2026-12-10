
import React from "react";
import {
  Users,
  GraduationCap,
  Car,
  CalendarCheck
} from "lucide-react";

import "../styles/SummaryCards.css";

const summaryData = [
  {
    title: "Total Students",
    value: "1,248",
    change: "+12.5%",
    description: "from last month",
    icon: Users,
    color: "blue"
  },
  {
    title: "Total Instructors",
    value: "32",
    change: "+4.2%",
    description: "from last month",
    icon: GraduationCap,
    color: "purple"
  },
  {
    title: "Total Vehicles",
    value: "48",
    change: "+2.1%",
    description: "from last month",
    icon: Car,
    color: "orange"
  },
  {
    title: "Upcoming Lessons",
    value: "86",
    change: "+8.4%",
    description: "from last week",
    icon: CalendarCheck,
    color: "green"
  }
];

function SummaryCards() {
  return (
    <div className="summary-cards">
      {summaryData.map((item) => {
        const Icon = item.icon;

        return (
          <div className="summary-card" key={item.title}>
            <div className={`summary-icon ${item.color}`}>
              <Icon size={23} />
            </div>

            <p className="summary-title">{item.title}</p>

            <h2 className="summary-value">{item.value}</h2>

            <p className="summary-change">
              <span>{item.change}</span>
              {" "}{item.description}
            </p>
          </div>
        );
      })}
    </div>
  );
}

export default SummaryCards;
