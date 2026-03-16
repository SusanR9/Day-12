import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function ThemeToggle() {

  const {theme, toggleTheme} = useContext(ThemeContext);

  const style = {
    background: theme === "light" ? "#fff" : "#333",
    color: theme === "light" ? "#000" : "#fff",
    padding: "20px"
  };

  return (

    <div style={style}>

      <h2>Theme: {theme}</h2>

      <button onClick={toggleTheme}>
        Toggle Theme
      </button>

    </div>

  );

}

export default ThemeToggle;