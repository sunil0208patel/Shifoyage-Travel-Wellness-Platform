import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./Style/HomePageA.css";
import { Link } from "react-router-dom";

function HomePageA() {
  const settings = {
    dots: false,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 4500,
    pauseOnHover: false,
  };

  return (
    <div className="wrapper">
      <Slider {...settings}>
        {/* //Spread operator passes all slider settings into react-slick. */}
        <HomePage_1
          path="/session"
          img="/A1.jpg"
          Ah1="Are You Ready To Transform?"
          Ah2="Enter a calm and welcoming space where emotions breathe and inner walls slowly fade."
          Ah3={
            <>
              {/* These guided sessions are immersive experiences — created to help
              you pause, reflect, <br /> and reconnect with the true self within you. */}
            </>
          }
          ABTN="Explore Our Sessions"
        />

        <HomePage_1
          path="/login"
          img="/A2.jpg"
          Ah1="Looking For Genuine Connection?"
          Ah2="Become part of a warm, supportive community grounded in wellness and empathy."
          // Ah3="A shared journey where we grow stronger together."
          ABTN="Join The Community"
        />

        <HomePage_1
          path="/trips"
          img="/A3.jpg"
          Ah1="Craving More Than Ordinary Getaways?"
          Ah2="Travel beyond destinations — into nature and yourself."
          // Ah3="Journeys designed to restore balance and clarity."
          ABTN="Explore Our Journeys"
        />

        <HomePage_1
          path="/trips"
          img="/A4.jpg"
          Ah1="Searching For Something Meaningful?"
          Ah2="A soulful sanctuary for seekers and wanderers."
          // Ah3="Here, we heal, connect, and evolve together."
          ABTN="Start Your Journey"
        />
      </Slider>
    </div>
  );
}

export default HomePageA;

/* ================= SLIDE COMPONENT ================= */

function HomePage_1({ Ah1, Ah2, Ah3, ABTN, img, path }) {
  return (
    <div className="homm_1">
      <div
        className="HomeA_dd1"
        style={{ backgroundImage: `url(${img})` }}
      ></div>

      <div className="HomeA_dd2">
        <p className="textA">{Ah1}</p>
        <p className="textB">{Ah2}</p>
        <p className="textB">{Ah3}</p>

        <Link to={path}>
          <button>{ABTN}</button>
        </Link>
      </div>
    </div>
  );
}
