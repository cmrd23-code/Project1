import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import Home from "./component/Home";
import { BrowserRouter, Route, Routes, } from "react-router-dom";
import Login from "./component/Login";
import Registration from "./component/Registration";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/login" element={<Login />}></Route>
          <Route path="/registration" element={<Registration/>}></Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
