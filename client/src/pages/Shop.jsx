import React, { useContext } from "react";
import { GameContext } from "../context/GameContext";
import "./Shop.css";

const Shop = () => {
  const { gold, setGold, diamonds, setDiamonds } = useContext(GameContext);

  const diamondCost = 1000;

  const buyDiamond = () => {
    if (gold >= diamondCost) {
      setGold(gold - diamondCost);
      setDiamonds(diamonds + 1);
    }
  };

  return (
    <div style={{ padding: 20, color: "white" }}>
      <div className="red">
        <h2 className="center">Shop</h2>
        <p className="center">Gold: 🪙 {gold}</p>
        <p className="center">Diamonds: 💎 {diamonds}</p>
        <div className="center-button">
          <button onClick={buyDiamond} disabled={gold < diamondCost}>
            Buy 1 Diamond for {diamondCost} Gold
          </button>
        </div>
      </div>
    </div>
  );
};

export default Shop;
