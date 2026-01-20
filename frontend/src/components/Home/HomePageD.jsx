import React, { useState } from "react";
import "./Style/HomePageD.css";
import { CiCirclePlus, CiCircleRemove } from "react-icons/ci";
import Card from "./Card";
import { Link } from "react-router-dom";

function HomePageD() {
  const [open1, setOpen1] = useState(false);

  const toggle1 = () => {
    setOpen1(!open1);
  };

  const [open2, setOpen2] = useState(false);

  const toggle2 = () => {
    setOpen2(!open2);
  };
  const [open3, setOpen3] = useState(false);

  const toggle3 = () => {
    setOpen3(!open3);
  };
  const [open4, setOpen4] = useState(false);

  const toggle4 = () => {
    setOpen4(!open4);
  };

  return (
    <div className="Questions1 relative ">
<h1 className="text-7xl ">Journeys That Transform Lives</h1>
<p className="text-2xl text-center">
Each Journey is carefully crafted to challenge  your perspectives, deepen your self-awareness, and guide you toward profound personal transformation. These aren't just trips — they're pathways to discovering who you truly are and who you're meant to become.</p>
        <div className="w-screen flex justify-center items-center">
        <Card></Card>
      </div>
      <h1 className="text-4xl">Frequently Asked Questions</h1>
      <div className="Question1">
        <div className="text1">
          <span>
            What makes Shifoyage different from other travel companies?
          </span>
          <span onClick={toggle1} style={{ cursor: "pointer" }}>
            {open1 ? <CiCircleRemove /> : <CiCirclePlus />}
          </span>
        </div>

        {open1 && (
          <div className=" opens ">
            Shifoyage focuses on transformative healing journeys rather than
            just sightseeing. We integrate mindfulness practices, personal
            growth activities, and meaningful community connections into every
            trip, creating experiences that heal and transform lives.
          </div>
        )}
      </div>
      <div className="Question1">
        <div className="text1">
          <span>
            What makes Shifoyage different from other travel companies?
          </span>
          <span onClick={toggle2} style={{ cursor: "pointer" }}>
            {open2 ? <CiCircleRemove /> : <CiCirclePlus />}
          </span>
        </div>

        {open2 && (
          <div className=" opens">
            Our journeys are designed for anyone seeking personal growth,
            healing, and meaningful connections. Whether you're dealing with
            life transitions, seeking clarity, or simply wanting to experience
            travel with purpose, you're welcome in our community.
          </div>
        )}
      </div>
      <div className="Question1">
        <div className="text1">
          <span>
            What makes Shifoyage different from other travel companies?
          </span>
          <span onClick={toggle3} style={{ cursor: "pointer" }}>
            {open3 ? <CiCircleRemove /> : <CiCirclePlus />}
          </span>
        </div>

        {open3 && (
          <div className=" opens">
            Shifoyage focuses on transformative healing journeys rather than
            just sightseeing. We integrate mindfulness practices, personal
            growth activities, and meaningful community connections into every
            trip, creating experiences that heal and transform lives.Expect a
            blend of adventure, introspection, and community building. Our trips
            include meditation sessions, group sharing circles, cultural
            immersion, nature therapy, and plenty of time for personal
            reflection and growth.
          </div>
        )}
      </div>
      <div className="Question1">
        <div className="text1">
          <span>
            What makes Shifoyage different from other travel companies?
          </span>
          <span onClick={toggle4} style={{ cursor: "pointer" }}>
            {open4 ? <CiCircleRemove /> : <CiCirclePlus />}
          </span>
        </div>

        {open4 && (
          <div className=" opens">
            Not at all! Our journeys welcome beginners and experienced
            practitioners alike. Our guides will support you regardless of your
            background, helping you engage with practices at your own comfort
            level.
          </div>
        )}
      </div>
    </div>
  );
}

export default HomePageD;
