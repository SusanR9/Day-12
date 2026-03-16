import React, { useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";

function LanguageSelector() {

  const { language, toggleLanguage } = useContext(LanguageContext);

  const text = {
    en: "Hello",
    fr: "Bonjour"
  };

  return (
    <div>
      <h2>Language Selector</h2>
      <h3>{text[language]}</h3>
      <button onClick={toggleLanguage}>Switch Language</button>
    </div>
  );
}

export default LanguageSelector;