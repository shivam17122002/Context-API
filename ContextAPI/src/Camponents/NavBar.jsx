import React from "react";
import { useTheme } from "../Context/ThemeContext";

const NavBar = () => {
  const { theme, toggleTheme } = useTheme();
  const d = theme === "dark";
  return (
    <nav
      className={`
      flex justify-between items-center px-5 py-3
      ${d ? "bg-[#1a1b26] border-b border-[#2a2a3a]" : "bg-white border-b border-[#e8e4d8]"}
    `}
    >
      <span
        className={`
        font-medium
        ${d ? "text-[#e0e0f0]" : "text-[#1a1a1a]"}
      `}
      >
        MyApp
      </span>

      <button
        onClick={toggleTheme}
        className={`
        px-4 py-1.5 text-sm rounded-full transition-all
        ${d ? "bg-[#2a2a3a] text-[#a0a8c0]" : "bg-[#ede9df] text-[#555]"}
      `}
      >
        {d ? "Switch to Light" : "Switch to Dark"}
      </button>
    </nav>
  );
};

export default NavBar;
