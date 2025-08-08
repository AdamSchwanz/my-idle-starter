import React from "react";
import "./Button.css";

const Button = ({ icon, label, onClick }) => {
  return (
    <button className="game-button" onClick={onClick}>
      <span className="icon">{icon}</span> {label}
    </button>
  );
};

export default Button;
