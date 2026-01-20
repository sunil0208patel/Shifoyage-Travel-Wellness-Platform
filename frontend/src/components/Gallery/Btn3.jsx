import React from "react";

function Btn3() {
  const img = [
 "/AA3.jpg","/AA4.jpg","/AA5.jpg","/AA6.jpg",
    "/AA5.jpg","/AA6.jpg","/AA7.jpg","/AA8.jpg","/AA9.jpg",
    "/AA10.jpg","/AA11.jpg","/AA12.jpg","/AA13.jpg",
    "/AA14.jpg","/AA3.jpg","/AA4.jpg"
  ];

  return (
    <>
      {img.map((i, index) => (
        <div className="A" key={index}>
          <img
            src={i}
            alt={`gallery-${index}`}
            className="w-full h-full object-cover border-4 border-blue-700 rounded-lg"
          />
        </div>
      ))}
    </>
  );
}

export default Btn3;
