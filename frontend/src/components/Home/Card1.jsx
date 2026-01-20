import React from 'react'
import { FaClock, FaHeart, FaHiking, FaMapMarkedAlt, FaWater } from 'react-icons/fa'
import { IoHeart } from 'react-icons/io5'
import "./Style/Card.css";
function Card1({ img, place, trek, water, vibe }) {
  return (
    <div className="Card text-black">
      {/* IMAGE */}
      <div className={`relative img bg-cover bg-center ${img}`}>
        <span className="absolute left-4 top-4">
          <IoHeart className="text-red-600 text-2xl" />
        </span>

        <span className="absolute right-4 top-4 bg-white px-3 py-1 rounded-md text-sm">
          Experience Journey
        </span>

        <span className="absolute bottom-4 left-4 bg-white px-3 py-1 rounded-md font-semibold">
          ₹8999 / person
        </span>
      </div>

      {/* CONTENT */}
      <div className="content space-y-2">
        <h2 className="text-lg font-bold flex items-center gap-2">
          <FaMapMarkedAlt /> {place}

        </h2>

        <p className="flex items-center gap-2">
          <FaHiking /> {trek}
        </p>

        <p className="flex items-center gap-2">
          <FaWater /> {water}
        </p>

        <p className="flex items-center gap-2">
          <FaHeart /> {vibe}
        </p>

        <div className="flex justify-between items-center pt-3">
          <span className="flex items-center gap-2">
            <FaClock /> 5 Days Journey
          </span>

          <button className="bg-blue-600 hover:bg-blue-700 text-white rounded-md">
            Explore
          </button>
        </div>
      </div>
    </div>
  )
}

export default Card1

  
