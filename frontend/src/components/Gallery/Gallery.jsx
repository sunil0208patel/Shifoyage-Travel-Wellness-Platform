import React from "react";
import Topsection from "../Layout/Topsection";
import "./Gallery.css";
import { NavLink, Outlet } from "react-router-dom";

function Gallery() {
  return (
    <div className="gal">
      <Topsection
        img=" bg-[url('/A6.jpg')] bg-cover"
        text1="Memories"
        text2="Journey"
        text3="Moments"
        text4="Our Photo Gallery"
        text5="Relive the beautiful moments from our journeys."
        text6="Together"
        text7="Adventure"
      />

      <div className="gallery-wrapper">
        {/* Buttons */}
        <div className="btnsection">
          <NavLink className="btnAll" to="/gallery/btn1">ALL</NavLink>
          <NavLink className="btnAll" to="/gallery/btn2">Evolve Meet</NavLink>
          <NavLink className="btnAll" to="/gallery/btn3">Manan</NavLink>
          <NavLink className="btnAll" to="/gallery/btn4">Swar E Safar</NavLink>
          <NavLink className="btnAll" to="/gallery/btn5">Trips</NavLink>
        </div>

        {/* Child routes */}
        <div className="photos">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default Gallery;
