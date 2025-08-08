import React, { useContext } from "react";
import { GameContext } from "../context/GameContext";
import "./Home.css";

const Home = () => {
  const { addGold } = useContext(GameContext);

  return (
    <div style={{ padding: 20 }}>
      <h2 className="center">Home</h2>
      <div className="center">
        <p>Welcome to the idle game!</p>
        <p>
          Watch your gold in the top bar and make sure to purchase upgrades in
          the upgrade shop
        </p>
        <p>Click below to earn some gold.</p>
        <button onClick={() => addGold(1)}>Mine 1 Gold</button>
      </div>
    </div>
  );
};

export default Home;
