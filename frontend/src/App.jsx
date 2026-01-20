import React from "react";
import { Route, Routes } from "react-router-dom";
import HomeBody from "./components/HomeBody";
import Contact from "./components/Contact/Contact";
import Trips from "./components/Trips/Trips";
import Login from "./components/Login";

import About from "./components/About/About";
import Gallery from "./components/Gallery/Gallery";

import Register from "./components/Register";
import Btn1 from "./components/Gallery/Btn1";
import Btn2 from "./components/Gallery/Btn2";
import Btn3 from "./components/Gallery/Btn3";
import Btn4 from "./components/Gallery/Btn4";
import Btn5 from "./components/Gallery/Btn5";
import Mapsearch from "./components/Trips/Mapsearch";

import Dashboard from "./components/Dashboard/Dashboard";
import MainLayout from "./MainLayout";

function App() {
  return (
    <div>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomeBody />} />
          <Route path="/trips" element={<Trips />} />
          <Route path="/about" element={<About />} />
          <Route path="/gallery" element={<Gallery />}>
            <Route path="btn1" element={<Btn1 />} />
            <Route path="btn2" element={<Btn2 />} />
            <Route path="btn3" element={<Btn3 />} />
            <Route path="btn4" element={<Btn4 />} />
            <Route path="btn5" element={<Btn5 />} />
          </Route>
          <Route path="/contact" element={<Contact />} />
          <Route path="/maps" element={<Mapsearch />} />
          <Route path="/Dash" element={<Dashboard />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
