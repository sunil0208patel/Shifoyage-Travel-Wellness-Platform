import React, { useEffect, useState } from "react";
import "./Topsection.css";
function Topsection({
  text1,
  text2,
  text3,
  text4,
  text5,
  text6,
  text7,
  img,
  showButton = false,
  buttonText = "Explore Now",
  buttonLink = "/trips",
  buttonIcon = "→"
}) {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className={`topsection-wrapper ${img} bg-cover bg-no-repeat bg-center`}>
      {/* Gradient overlay for better text readability */}
      <div className="gradient-overlay"></div>
      
      {/* Animated background particles */}
      <div className="particles">
        {[...Array(20)].map((_, i) => (
          <div 
            key={i} 
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              width: `${Math.random() * 10 + 2}px`,
              height: `${Math.random() * 10 + 2}px`
            }}
          ></div>
        ))}
      </div>

      <div className={`contain-content ${isLoaded ? 'loaded' : ''}`}>
        {/* Floating text elements with different animation delays */}
        <p className="flotting1" style={{ animationDelay: '0.2s' }}>{text1}</p>
        <p className="flotting2" style={{ animationDelay: '0.4s' }}>{text2}</p>
        <p className="flotting3" style={{ animationDelay: '0.6s' }}>{text3}</p>

        {/* Main content with fade-in effect */}
        <div className="main-content">
          <h1 className="main-heading animate-text-gradient">
            {text4}
          </h1>
          <p className="main-subtitle">
            {text5}
          </p>
        </div>

        {/* Additional floating text */}
        <p className="flotting4" style={{ animationDelay: '0.8s' }}>{text6}</p>
        <p className="flotting5" style={{ animationDelay: '1s' }}>{text7}</p>

        {/* Optional CTA Button */}
        {showButton && (
          <div className="cta-container">
            <a 
              href={buttonLink} 
              className="cta-button pulse-animation"
              aria-label={buttonText}
            >
              <span className="button-text">{buttonText}</span>
              <span className="button-icon">{buttonIcon}</span>
            </a>
          </div>
        )}

        {/* Scroll indicator */}
        <div className="scroll-indicator">
          <div className="mouse">
            <div className="wheel"></div>
          </div>
          <span className="scroll-text">Scroll</span>
        </div>
      </div>
    </section>
  );
}

export default Topsection;