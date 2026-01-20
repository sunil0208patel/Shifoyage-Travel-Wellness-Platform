import React from "react";
import "./About.css";
import Topsection from "../Layout/Topsection";
import { Link } from "react-router-dom";

import { IoHeart } from "react-icons/io5";
import {
  FaUsers,
  FaRegClock,
  FaStar,
  FaArrowRight,
  FaPhoneAlt,
} from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import Path from "./Path";

function About() {
  const images = [
    "/A1.jpg",
    "/A2.jpg",
    "/A3.jpg",
    "/A5.jpg"
  ];

  return (
    <div className="about-page">
      {/* ================= Hero Section ================= */}
      <Topsection
        img="bg-[url('/AA12.jpg')]"
        text1="Growth"
        text2="Healing"
        text3="Soul"
        text4="Welcome to Shifoyage"
        text5="More Than a Trip. It's a Reconnection to Your Soul, Nature, and a Community That Lasts a Lifetime."
        text6="Connection"
        text7="Adventure"
      />

      {/* ================= CTA Buttons ================= */}
      <div className="about-cta">
        <Link to="/trips" className="btn secondary">Your Journey</Link>
        <Link to="/contact" className="btn primary">Connect With Us</Link>
      </div>

      {/* ================= Connection Section ================= */}
      <section className="connection">
        <div className="heart">
          <IoHeart />
        </div>

        <h2>A Space for Growth, Healing & Connection</h2>

        <p>
          At Shifoyage, we believe in the transformative power of self-awareness
          and community. Personal growth and collective upliftment go hand in
          hand.
        </p>

        <p>
          We create a welcoming space to explore, reflect, and connect — because
          healing happens best when we journey together.
        </p>
      </section>

      {/* ================= Philosophy Section ================= */}
      <section className="philosophy">
        <header>
          <h2>Our Philosophy</h2>
          <p>Three core principles that guide everything we do</p>
        </header>

        <div className="philosophy-cards">
          <div className="card">
            <IoHeart className="icon red" />
            <h3>Soulful Growth</h3>
            <p>
              Life-changing sessions on self, life, and relationships in a safe,
              reflective space.
            </p>
          </div>

          <div className="card">
            <FaUsers className="icon blue" />
            <h3>Authentic Community</h3>
            <p>
              You're not a customer — you become family through stories and deep
              connection.
            </p>
          </div>

          <div className="card">
            <FaRegClock className="icon green" />
            <h3>Beyond Sightseeing</h3>
            <p>
              Adventure blended with mindful trekking and reflective journaling.
            </p>
          </div>
        </div>
      </section>

      {/* ================= Journey Section ================= */}
      <section className="journey">
        <div className="journey-text">
          <h2>Our Journey & Impact</h2>
          <p>
            Since our beginning, Shifoyage has touched many lives through
            reflective sessions, nature adventures, and soulful gatherings.
          </p>
          <p>
            Every step of the journey is about helping each other grow a little
            more.
          </p>

          <div className="journey-meta">
            <strong>Founded with Love</strong>
            <span>Building connections since 2023</span>
          </div>
        </div>

        <div className="journey-card">
          <FaRegClock className="icon blue" />
          <h3>Our Mission</h3>
          <p>
            Creating transformative travel experiences that heal, connect, and
            inspire lasting change.
          </p>
        </div>
      </section>

      {/* ================= Impact Section ================= */}
      <section className="impact">
        <header>
          <h2>Our Impact</h2>
          <p>Every journey creates ripples that transform lives</p>
        </header>

        <div className="impact-grid">
          <div className="impact-box">
            <IoHeart className="icon red" />
            <h3>500+</h3>
            <p>Transformed Lives</p>
          </div>

          <div className="impact-box">
            <FaLocationDot className="icon blue" />
            <h3>98%</h3>
            <p>Satisfaction Rate</p>
          </div>

          <div className="impact-box">
            <FaStar className="icon gold" />
            <h3>10+</h3>
            <p>Destinations</p>
          </div>

          <div className="impact-box">
            <FaStar className="icon gold" />
            <h3>4.9★</h3>
            <p>Average Rating</p>
          </div>
        </div>
      </section>

      {/* ================= Join Community Section ================= */}
      <section className="join-community">
        <div className="join-content">
          <h1>Join the Family</h1>
          <p>
            Remember, Shifoyage isn't just for those who have traveled with us
            before—it's a community and a home for anyone seeking support or a
            listening ear.
          </p>
          <p>
            We're here to support you—because at the end of the day, we're all
            in this journey together.
          </p>
        </div>

        <div className="final-cta">
          <Link to="/trips" className="cta-btn">
            Explore Our Journeys <FaArrowRight />
          </Link>

          <Link to="/contact" className="cta-btn outline">
            Get in Touch <FaPhoneAlt />
          </Link>
        </div>

        {/* Image Gallery Section */}
        <div className="image-gallery">
          {images.map((image, index) => (
            <div 
              key={index} 
              className="gallery-image"
              style={{ backgroundImage: `url(${image})` }}
              title={`Shifoyage Experience ${index + 1}`}
              aria-label={`Travel experience image ${index + 1}`}
            >
              <div className="image-overlay">
                <span>Experience {index + 1}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
      <Path/>
    </div>
  );
}

export default About;