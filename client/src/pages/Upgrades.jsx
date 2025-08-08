import React, { useContext } from "react";
import { GameContext } from "../context/GameContext";
import "./Upgrades.css";

const Upgrades = () => {
  const {
    gold,
    setGold,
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
  } = useContext(GameContext);

  const isMaxed = {
    tickSpeed: tickSpeed <= tickSpeedMin,
    doubleGoldChance: doubleGoldChance >= doubleGoldChanceMax,
  };

  const unlockRequirements = {
    goldPerTick: 0,
    tickSpeed: 200,
    bonusGoldPercent: 500,
    doubleGoldChance: 1000,
  };

  const buyUpgrade = (type) => {
    const unlockReq = unlockRequirements[type];
    if (totalGoldEarned < unlockReq) return;
    if (gold < upgradeCosts[type]) return;
    if (type === "tickSpeed" && isMaxed.tickSpeed) return;
    if (type === "doubleGoldChance" && isMaxed.doubleGoldChance) return;

    setGold(gold - upgradeCosts[type]);
    setUpgradeLevels((prev) => ({
      ...prev,
      [type]: prev[type] + 1,
    }));
    setUpgradeCosts((prev) => ({
      ...prev,
      [type]: Math.floor(prev[type] * 1.5),
    }));

    switch (type) {
      case "goldPerTick":
        setGoldPerTick(goldPerTick + 1);
        break;
      case "tickSpeed":
        setTickSpeed((prev) => Math.max(prev - 100, tickSpeedMin));
        break;
      case "bonusGoldPercent":
        setBonusGoldPercent(bonusGoldPercent + 10);
        break;
      case "doubleGoldChance":
        setDoubleGoldChance((prev) => Math.min(prev + 10, doubleGoldChanceMax));
        break;
      default:
        break;
    }
  };

  const goldPerSecond =
    (goldPerTick *
      (1 + bonusGoldPercent / 100) *
      (1 + doubleGoldChance / 100)) /
    (tickSpeed / 1000);

  const getButtonText = (type, label, effect) => {
    if (totalGoldEarned < unlockRequirements[type]) {
      return `🔒 ${label} — Unlocks at ${unlockRequirements[type]} Total Gold Earned`;
    }
    if (type === "tickSpeed" && isMaxed.tickSpeed) {
      return `${label} — MAXED`;
    }
    if (type === "doubleGoldChance" && isMaxed.doubleGoldChance) {
      return `${label} — MAXED`;
    }
    return `${label} — Cost: ${upgradeCosts[type]} Gold (Level: ${upgradeLevels[type]})\n${effect}`;
  };

  const getButtonStyle = (type) => {
    const locked = totalGoldEarned < unlockRequirements[type];
    const maxed =
      (type === "tickSpeed" && isMaxed.tickSpeed) ||
      (type === "doubleGoldChance" && isMaxed.doubleGoldChance);
    return locked || maxed ? { color: "lightgrey", cursor: "not-allowed" } : {};
  };

  return (
    <div style={{ padding: 20, color: "white" }}>
      <h2 className="center">Upgrades</h2>
      <p className="center">🪙 {gold}</p>
      <p className="center">Total 🪙 Earned: {totalGoldEarned}</p>
      <p className="center">🪙/sec: {goldPerSecond.toFixed(2)}</p>

      <div className="button-group">
        <button
          onClick={() => buyUpgrade("goldPerTick")}
          style={getButtonStyle("goldPerTick")}
          disabled={totalGoldEarned < unlockRequirements.goldPerTick}
        >
          {getButtonText(
            "goldPerTick",
            "Increase Gold Per Tick (+1)",
            `Current Gold/Tick: ${goldPerTick}`
          )}
        </button>

        <button
          onClick={() => buyUpgrade("tickSpeed")}
          style={getButtonStyle("tickSpeed")}
          disabled={
            totalGoldEarned < unlockRequirements.tickSpeed || isMaxed.tickSpeed
          }
        >
          {getButtonText(
            "tickSpeed",
            "Increase Tick Speed (-100ms)",
            `Current: ${tickSpeed}ms, Min: ${tickSpeedMin}ms`
          )}
        </button>

        <button
          onClick={() => buyUpgrade("bonusGoldPercent")}
          style={getButtonStyle("bonusGoldPercent")}
          disabled={totalGoldEarned < unlockRequirements.bonusGoldPercent}
        >
          {getButtonText(
            "bonusGoldPercent",
            "Bonus Gold % (+10%)",
            `Current Bonus: ${bonusGoldPercent}%`
          )}
        </button>

        <button
          onClick={() => buyUpgrade("doubleGoldChance")}
          style={getButtonStyle("doubleGoldChance")}
          disabled={
            totalGoldEarned < unlockRequirements.doubleGoldChance ||
            isMaxed.doubleGoldChance
          }
        >
          {getButtonText(
            "doubleGoldChance",
            "Double Gold Chance (+10%)",
            `Current: ${doubleGoldChance}%, Max: ${doubleGoldChanceMax}%`
          )}
        </button>
      </div>
    </div>
  );
};

export default Upgrades;
