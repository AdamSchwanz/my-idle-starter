import React, { useContext } from "react";
import { GameContext } from "../context/GameContext";
import Button from "./Button";
import StatDisplay from "./StatDisplay";
import "./Topbar.css";

const Topbar = ({ onNavigate }) => {
  const { gold, xp, diamonds } = useContext(GameContext);

  return (
    <div className="topbar">
      <div className="stats-row">
        <StatDisplay icon="🪙" label="Gold" value={gold} />
        <StatDisplay icon="⭐" label="XP" value={xp} />
        <StatDisplay icon="💎" label="Diamonds" value={diamonds} />
      </div>

      <div className="buttons-row">
        <Button icon="🏠" onClick={() => onNavigate("home")} />
        <Button icon="💰" onClick={() => onNavigate("shop")} />
        <Button icon="⚙️" onClick={() => onNavigate("upgrades")} />
        {/* Placeholders */}
        <Button icon="📦" onClick={() => alert("Button 4 clicked")} />
        <Button icon="🔔" onClick={() => alert("Button 5 clicked")} />
        <Button icon="📈" onClick={() => alert("Button 6 clicked")} />
        <Button icon="❓" onClick={() => alert("Button 7 clicked")} />
      </div>
    </div>
  );
};

export default Topbar;
