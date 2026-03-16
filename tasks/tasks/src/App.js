import logo from './logo.svg';
import './App.css';

import React from "react";

import { CounterProvider } from "./context/CounterContext";
import { ThemeProvider } from "./context/ThemeContext";
import { UserProvider } from "./context/UserContext";

import ChildA from "./components/ChildA";
import ChildB from "./components/ChildB";
import NestedChild from "./components/ChildN.js";
import ThemeToggle from "./components/ThemeToggle";
import UsersList from "./components/UsersList";

function App() {

  return (

    <ThemeProvider>
    <CounterProvider>
    <UserProvider>

      <div style={{padding:"20px"}}>

        <h1>React Context API Tasks</h1>

        <ThemeToggle/>

        <hr/>

        <h2>Counter Context</h2>

        <ChildA/>
        <ChildB/>
        <NestedChild/>

        <hr/>

        <UsersList/>

      </div>

    </UserProvider>
    </CounterProvider>
    </ThemeProvider>

  );

}

export default App;