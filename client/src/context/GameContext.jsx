import React, { createContext, useState, useEffect } from "react";

export const GameContext = createContext();

export const GameProvider = ({ children }) => {
  // Core game states
  const [gold, setGold] = useState(100);
  const [xp, setXp] = useState(0);
  const [upgrades, setUpgrades] = useState({});

  // Upgrades stats
  const [goldPerTick, setGoldPerTick] = useState(1);
  const [tickSpeed, setTickSpeed] = useState(1000);
  const [bonusGoldPercent, setBonusGoldPercent] = useState(0);
  const [doubleGoldChance, setDoubleGoldChance] = useState(0);

  // Track total gold earned (used for unlock conditions)
  const [totalGoldEarned, setTotalGoldEarned] = useState(100);

  // Persistent upgrade costs & levels
  const [upgradeCosts, setUpgradeCosts] = useState({
    goldPerTick: 50,
    tickSpeed: 100,
    bonusGoldPercent: 150,
    doubleGoldChance: 200,
  });

  const [upgradeLevels, setUpgradeLevels] = useState({
    goldPerTick: 0,
    tickSpeed: 0,
    bonusGoldPercent: 0,
    doubleGoldChance: 0,
  });

  // Limits
  const tickSpeedMin = 200;
  const doubleGoldChanceMax = 100;
  const [diamonds, setDiamonds] = React.useState(0);
  // Gold increment interval logic
  useEffect(() => {
    const interval = setInterval(() => {
      setGold((prevGold) => {
        let goldThisTick = goldPerTick;
        goldThisTick += goldThisTick * (bonusGoldPercent / 100);

        if (Math.random() * 100 < doubleGoldChance) {
          goldThisTick *= 2;
        }

        const earned = Math.floor(goldThisTick);
        setTotalGoldEarned((prevTotal) => prevTotal + earned);
        return prevGold + earned;
      });
    }, tickSpeed);

    return () => clearInterval(interval);
  }, [goldPerTick, tickSpeed, bonusGoldPercent, doubleGoldChance]);

  // Function to manually add gold (e.g. click button)
  const addGold = (amount) => {
    setGold((prev) => {
      setTotalGoldEarned((prevTotal) => prevTotal + amount);
      return prev + amount;
    });
  };

  return (
    <GameContext.Provider
      value={{
        gold,
        setGold,
        xp,
        setXp,
        upgrades,
        setUpgrades,
        goldPerTick,
        setGoldPerTick,
        tickSpeed,
        setTickSpeed,
        bonusGoldPercent,
        setBonusGoldPercent,
        doubleGoldChance,
        setDoubleGoldChance,
        totalGoldEarned,
        upgradeCosts,
        setUpgradeCosts,
        upgradeLevels,
        setUpgradeLevels,
        tickSpeedMin,
        doubleGoldChanceMax,
        addGold,
        diamonds,
        setDiamonds,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};
