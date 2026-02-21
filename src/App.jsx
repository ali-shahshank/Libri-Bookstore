import React from "react";
import { Routes, Route } from "react-router-dom";
import "./index.css";
import Landingpage from "./Landingpage/Landingpage";
import Catalog from "./Catalog/Catalog";
import About from "./About/About";
import Contact from "./Contact/Contact";
import SignIn from "./Sign-in/SignIn";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Landingpage />}></Route>
        <Route path="/Catalog" element={<Catalog />}></Route>
        <Route path="/About" element={<About />}></Route>
        <Route path="/Contact" element={<Contact />}></Route>
        <Route path="/Sign-in" element={<SignIn />}></Route>
      </Routes>
    </>
  );
};

export default App;
