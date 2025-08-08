import React from "react";
import "./StatDisplay.css";

const StatDisplay = ({ icon, label, value }) => {
  return (
    <div className="stat-display">
      <span className="icon">{icon}</span>
      <span className="label">{label}: </span>
      <span className="value">{value}</span>
    </div>
  );
};

export default StatDisplay;
