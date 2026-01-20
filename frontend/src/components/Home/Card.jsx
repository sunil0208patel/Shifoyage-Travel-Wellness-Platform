import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./Style/Card.css";
import Card1 from "./Card1";

function Card() {
  const data = [
    {
      img: "bg-[url('/A9.jpg')]",
      place: "Jibhi & Tirthan Valley",
      trek: "Serolsar Lake Trek",
      water: "Jibhi & Chhoie Waterfall",
      vibe: "Soulful Dialogues",
    },
    {
      img: "bg-[url('/A10.jpg')]",
      place: "Dharamshala & Triund",
      trek: "Triund Summit Trek",
      water: "Camping Under Stars",
      vibe: "Healing the Heart",
    },
    {
      img: "bg-[url('/A11.jpg')]",
      place: "Manali – Solang – Kasol",
      trek: "Atal Tunnel & Solang",
      water: "Jogini Waterfalls",
      vibe: "Riverside Camping",
    },
    {
      img: "bg-[url('/A1.jpg')]",
      place: "Hong Kong Disneyland",
      trek: "Theme Park Tour",
      water: "City Views",
      vibe: "Family Fun",
    },
  ];

  const settings = {
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: true,

    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 640, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <div className="w-3/4 m-auto py-10">
      <Slider {...settings}>
        {data.map((item, i) => (
          <div key={i} className="px-3">
            <Card1 {...item} />
          </div>
        ))}
      </Slider>
    </div>
  );
}

export default Card;

