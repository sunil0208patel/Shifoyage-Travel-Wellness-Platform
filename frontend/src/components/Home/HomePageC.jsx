import React from "react";
import "./Style/HomePageC.css";
import { FaChessPawn, FaRegCompass, FaUsers } from "react-icons/fa";
import { MdOutlinePhotoSizeSelectActual } from "react-icons/md";

function HomePageC() {
  // Video array for autoplay
  const videos = [
    "/VID-20251024-WA0006.mp4",
    "/VID-20251024-WA0007.mp4",
    "/VID-20251024-WA0008.mp4",
    "/VID-20251024-WA0009.mp4",
    "/VID-20251024-WA0010.mp4",
    "/VID-20251024-WA0011.mp4",
    "/VID-20251024-WA0012.mp4",
  ];

  return (
    <div className="bg-white homec text-white">
      {/* Cards */}
      <div className="cards w-full h-full ">
        <div className="bg-black"></div>
        <div className="card1 w-62 h-72 bg-[url('/A5.jpg')] bg-cover rounded-2xl border-2 border-b-blue-950 ">
          <h1 className=" icon  flex justify-center items-center rounded-full">
            <FaChessPawn className="text-white icontext" />
          </h1>
          <h1 className="text-white text-2xl">Shifa – Healing</h1>
          <p className="">
            Healing is not a destination. It's a journey. A journey within. A
            voyage toward wholeness. Inviting you into a space where
            transformation happens gently, softly and together.
          </p>
        </div>
        <div className="card1 w-62 h-72 bg-[url('/A6.jpg')]  bg-cover rounded-2xl border-2 border-b-blue-950 ">
          <h1 className=" flex justify-center items-center rounded-full icon">
            <FaUsers className="text-white  icontext " />
          </h1>
          <h1 className="text-white text-2xl">Community</h1>
          <p>
            Healing thrives in honest connection. We are a tribe of seekers,
            holding space for each other's growth, joy, questions, and silence.
          </p>
        </div>
        <div className="card1 w-62 h-72 bg-[url('/A8.jpg')]  bg-cover rounded-2xl border-2 border-b-blue-950 ">
          <h1 className=" flex justify-center items-center rounded-full icon">
            <MdOutlinePhotoSizeSelectActual className="text-white  icontext " />
          </h1>
          <h1 className="text-white text-2xl">Voyage - Journey</h1>
          <p>
            Every path leads to discovery. We create transformative Journeys
            that go beyond destinations to touch the depths of your soul.
          </p>
        </div>
        <div className="card1 w-62 h-72 bg-[url('/A7.jpg')] bg-cover rounded-2xl border-2 border-b-blue-950 ">
          <h1 className=" flex justify-center items-center rounded-full icon ">
            <FaRegCompass className="text-white  icontext " />
          </h1>
          <h1 className="text-white text-2xl">Purpose</h1>
          <p>
            Travel with intention. Live with alignment. Every experience with
            Shifoyage is crafted to bring you closer to who you truly are — and
            who you're becoming.
          </p>
        </div>
      </div>
      <div className="flex justify-center items-center flex-col text-black gap-3">
        <h1 className="text-5xl">You need to travel because</h1>
        <p className="text-center text-2xl">
          You should travel because it shows you the strength of your own mind
          and body, helps you realize you are part of a shared human journey,{" "}
          <br /> and allows you to witness the magnificent variety of nature,
          leading your heart and mind toward greater peace and clarity
        </p>
      </div>
       <div className="cards w-full h-full">
        {videos.map((video, i) => (
          <video
            key={i}
            src={video}
            autoPlay
            muted
            loop
            controls
            playsInline
            className="card1 w-40 h-60  rounded-2xl border-2 "
          />
        ))}
      </div>
    </div>
  );
}

export default HomePageC;
