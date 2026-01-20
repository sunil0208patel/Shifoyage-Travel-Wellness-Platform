import React, { useEffect, useState } from "react";
import "./Style/HomePageB.css";
import { Link } from "react-router-dom";

function HomePageB() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="homeB_d1">
      {/* Main Heading */}
      <div className={`main-heading-container ${isVisible ? 'visible' : ''}`}>
        <h1 className="homeB_h1 text-blue-600">
          Every journey starts with a
          <span className="highlight"> moment</span> that brings us together.
        </h1>
      </div>

      {/* Animated GIF Section */}
      <div className="gif-section">
        <div className="gif-container">
          <div className="gif-wrapper">
            <div 
              className="gif-bg bg-cover bg-no-repeat bg-center"
              style={{ backgroundImage: "url('/travelingGIF.gif')" }}
            ></div>
            <div className="gif-overlay"></div>
            <div className="gif-content">
              <span className="gif-text">Journey with Purpose</span>
              <span className="gif-subtext">Transformative Experiences</span>
            </div>
          </div>
        </div>
      </div>

      {/* VitaTrust Equation */}
      <div className={`text-section ${isVisible ? 'visible' : ''}`}>
        <div className="equation-container">
          <div className="equation-item">
     
            <span className="equation-title">Shifa</span>
            <p className="equation-desc">Healing through nature</p>
          </div>
          
          <div className="equation-symbol">
            <span className="plus">+</span>
          </div>
          
          <div className="equation-item">
       
            <span className="equation-title">Voyage</span>
            <p className="equation-desc">Journey</p>
          </div>
          
          <div className="equation-symbol">
            <span className="equals">=</span>
          </div>
          
          <div className="equation-result">
            <span className="result-title">Shifoyage  Adventures</span>
            <p className="result-desc"> A Healing journeys</p>
          </div>
        </div>

        {/* Text Content */}
        <div className="text-content">
          <div className="text-block">
            <p className="p1 text-gray-900">
              Healing begins the moment the journey starts.
            </p>
            <div className="underline-animation"></div>
          </div>
          
          <div className="text-block">
            <p className="p2 text-gray-800">
              An inward voyage. A return to wholeness.
            </p>
            <div className="underline-animation delay-1"></div>
          </div>
          
          <div className="text-block">
            <p className="p3 text-gray-600">
              Inviting you into spaces where transformation happens gently,
              soulfully, and together
            </p>
            <div className="underline-animation delay-2"></div>
          </div>
        </div>

        {/* CTA Buttons */}
      <div className="cta-section">
  <Link to="/contact" className="cta-btn primary">
    Start Your Journey
    <svg className="arrow-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
        d="M17 8l4 4m0 0l-4 4m4-4H3" />
    </svg>
  </Link>

  <Link to="/about" className="cta-btn secondary">
    Learn More
    <svg className="arrow-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
        d="M9 5l7 7-7 7" />
    </svg>
  </Link>
</div>

      </div>

      {/* Floating Elements */}
      <div className="floating-elements">
        <div className="floating-circle circle-1"></div>
        <div className="floating-circle circle-2"></div>
        <div className="floating-circle circle-3"></div>
        <div className="floating-dot dot-1"></div>
        <div className="floating-dot dot-2"></div>
        <div className="floating-dot dot-3"></div>
      </div>
    </div>
  );
}

export default HomePageB;