import React from "react";
import {
  FiCompass,
  FiUsers,
  FiHeart,
  FiStar,
  FiClock,
  FiMapPin,
  FiMessageCircle,
  FiGlobe,
} from "react-icons/fi";
import { GiLindenLeaf } from "react-icons/gi";
import { Link } from "react-router-dom";
import "./About.css";

function Path() {
  const offerings = [
  {
    path: "/trips",
    title: "Journeys",
    description:
      "Mindful travel experiences that blend adventure with introspection. Trek through mountains, camp under stars, and discover yourself.",
    features: [
      "Mountain Treks",
      "Nature Immersion",
      "Reflective Travel",
      "Community Bonding",
    ],
    color: "#4A6B8A",
    icon: <FiCompass />,
    gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  },
  {
    path: "/login",
    title: "Community",
    description:
      "A family of seekers, dreamers, and conscious individuals. Connect, share, and grow together beyond individual experiences.",
    features: [
      "Bonfire Stories",
      "Monthly Meetups",
      "Peer Support",
      "Lasting Friendships",
    ],
    color: "#6A8A7A",
    icon: <FiUsers />,
    gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
  },
];

  const beliefs = [
    {
      title: "Joy and depth can coexist",
      description:
        "Life isn't about choosing between happiness and meaning. We embrace both.",
      icon: <FiHeart />,
      color: "#FF6B6B",
    },
    {
      title: "Growth happens in community",
      description:
        "We're stronger together. Healing and transformation are collective journeys.",
      icon: <FiGlobe />,
      color: "#4ECDC4",
    },
    {
      title: "Nature is our teacher",
      description:
        "The mountains, rivers, and forests remind us of life's simple truths.",
      icon: <GiLindenLeaf />,
      color: "#45B7D1",
    },
    {
      title: "Authenticity over perfection",
      description:
        "We show up as we are—raw, real, and beautifully imperfect.",
      icon: <FiStar />,
      color: "#96CEB4",
    },
    {
      title: "Questions matter more than answers",
      description:
        "We don't have all the solutions, and that's okay. The journey is the destination.",
      icon: <FiMapPin />,
      color: "#FFEAA7",
    },
    {
      title: "Transformation takes time",
      description:
        "Real change is gradual, gentle, and deeply personal. We honor your pace.",
      icon: <FiClock />,
      color: "#DDA0DD",
    },
  ];

  return (
    <div className="path-container">
      {/* CORE BELIEFS */}
      <div className="section-wrapper">
        <div className="path-header">
          <h1 className="section-title kf">Core Beliefs</h1>
          <p className="subtitle">
            These principles guide everything we do and every space we create
          </p>
        </div>

        <div className="beliefs-grid">
          {beliefs.map((belief, index) => (
            <div key={index} className="belief-card">
              <div
                className="card-icon-wrapper"
                style={{ color: belief.color }}
              >
                {belief.icon}
              </div>

              <div className="card-number">
                {String(index + 1).padStart(2, "0")}
              </div>

              <h2>{belief.title}</h2>
              <p>{belief.description}</p>

              <div
                className="card-underline"
                style={{ backgroundColor: belief.color }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* OFFERINGS */}
      <div className="section-wrapper">
        <div className="path-header">
          <h1 className="section-title">What We Offer</h1>
          <p className="subtitle">
            Three pathways to growth, connection, and transformation
          </p>
        </div>

        <div className="offerings-grid">
          {offerings.map((offering, index) => (
            <div key={index} className="offering-card">
              <div
                className="card-glow"
                style={{ background: offering.gradient }}
              />

              <div className="card-content">
                <div className="card-title-section">
                  <span
                    className="title-icon"
                    style={{ color: offering.color }}
                  >
                    {offering.icon}
                  </span>
                  <h2>{offering.title}</h2>
                  <div
                    className="title-underline"
                    style={{ background: offering.gradient }}
                  />
                </div>

                <p className="card-description">{offering.description}</p>

                <ul className="features-list">
                  {offering.features.map((feature, i) => (
                    <li key={i} className="feature-item">
                      ✓ {feature}
                    </li>
                  ))}
                </ul>

<Link to={offering.path} className="explore-link"><button className="explore-button"style={{ "--button-color": offering.color }}>Explore Path <span className="button-arrow">→</span></button></Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Path;
