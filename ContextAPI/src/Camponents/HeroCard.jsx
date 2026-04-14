import React from "react";
import { useTheme } from "../Context/ThemeContext";

const HeroCard = () => {
  const { theme } = useTheme(); // only what we need
  const d = theme === "dark";

  return (
    <section
      style={{
        background: d ? "#0f1117" : "#f9f7f0",
        padding: "40px 20px",
        textAlign: "center",
      }}
    >
      <h1 style={{ color: d ? "#e0e0f0" : "#1a1a1a", fontSize: "22px" }}>
        Welcome to MyApp
      </h1>
      <p style={{ color: d ? "#6a7080" : "#888", marginTop: "8px" }}>
        Current theme: <strong>{theme}</strong>
      </p>
    </section>
  );
};

export default HeroCard;
