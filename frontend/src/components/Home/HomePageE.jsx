import React from "react";
import "./Style/HomePageE.css";

function HomePageE() {
  const videos = [
    "/A.mp4",
    "/B.mp4",
    "/C.mp4",
    "/D.mp4",
    "/E.mp4",
    "/travel_1.mp4",
    "/travel_2.mp4",
  ];

  return (
    <div className="video-gallery">
      {videos.map((src, index) => (
        <div className="A" key={index}>
          <video
            src={src}
            controls
            preload="metadata"
          />
        </div>
      ))}
    </div>
  );
}

export default HomePageE;
