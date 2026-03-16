import logo from './logo.svg';
import './App.css';

import React from "react";

import { ThemeProvider } from "./context/ThemeContext";
import { AuthProvider } from "./context/AuthContext";
import { CounterProvider } from "./context/CounterContext";
import { LanguageProvider } from "./context/LanguageContext";

import ThemeSwitcher from "./components/ThemeSwitcher";
import AuthComponent from "./components/AuthComponent";
import CounterDisplay from "./components/CounterDisplay";
import CounterButton from "./components/CounterButton";
import LanguageSelector from "./components/LanguageSelector";

function App() {

  return (

    <ThemeProvider>
    <AuthProvider>
    <CounterProvider>
    <LanguageProvider>

      <div style={{padding:"20px"}}>

        <h1>React Context API Mini Projects</h1>

        <ThemeSwitcher/>

        <hr/>

        <AuthComponent/>

        <hr/>

        <h2>Counter with Context</h2>
        <CounterDisplay/>
        <CounterButton/>

        <hr/>

        <LanguageSelector/>

      </div>

    </LanguageProvider>
    </CounterProvider>
    </AuthProvider>
    </ThemeProvider>

  );
}

export default App;
