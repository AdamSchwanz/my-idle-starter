import React, { useState } from "react";
import { GameProvider } from "./context/GameContext";
import Topbar from "./components/Topbar";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Upgrades from "./pages/Upgrades";

const App = () => {
  const [page, setPage] = useState("home");

  const renderPage = () => {
    switch (page) {
      case "shop":
        return <Shop />;
      case "upgrades":
        return <Upgrades />;
      default:
        return <Home />;
    }
  };

  return (
    <GameProvider>
      <Topbar onNavigate={setPage} />
      <div className="app-container">
        <main>{renderPage()}</main>
      </div>
    </GameProvider>
  );
};

export default App;
