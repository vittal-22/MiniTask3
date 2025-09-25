import React, { useState, useEffect } from "react";

// Creativity: Add gradients and wildcards
const SOLID_COLORS = ["red", "green", "blue", "yellow", "purple", "orange"];
const GRADIENTS = [
  "linear-gradient(90deg, red, orange)",
  "linear-gradient(45deg, #36d1c4, #f7797d)",
  "linear-gradient(135deg, #e96443, #904e95)",
  "linear-gradient(225deg, #fc466b, #3f5efb)",
  "linear-gradient(315deg, #ee9ca7, #ffdde1)"
];
const WILDCARDS = [
  "repeating-linear-gradient(45deg, #606dbc, #606dbc 10px, #465298 10px, #465298 20px)",
  "radial-gradient(circle, #fff700 40%, #ff4e00 100%)"
];

const ALL_BANNERS = [...SOLID_COLORS, ...GRADIENTS, ...WILDCARDS];

// Helper: Get a random banner, exclude current
function getRandomBanner(exclude) {
  const filtered = ALL_BANNERS.filter(b => b !== exclude);
  return filtered[Math.floor(Math.random() * filtered.length)];
}

// Helper: Display banner name
function bannerDisplayName(banner) {
  if (SOLID_COLORS.includes(banner)) return banner;
  if (GRADIENTS.includes(banner)) return "Gradient";
  if (WILDCARDS.includes(banner)) return "Wild Card";
  return "Unknown";
}

export default function ColorBannerGuess() {
  const [currentBanner, setCurrentBanner] = useState(ALL_BANNERS[0]);
  const [nextBanner, setNextBanner] = useState(getRandomBanner(ALL_BANNERS[0]));
  const [streak, setStreak] = useState(0);
  const [message, setMessage] = useState("");
  const [animate, setAnimate] = useState(false);

  // Banner loop and animation
  useEffect(() => {
    const interval = setInterval(() => {
      setAnimate(true);
      setTimeout(() => {
        setCurrentBanner(nextBanner);
        setNextBanner(getRandomBanner(nextBanner));
        setAnimate(false);
        setMessage("");
      }, 400);
    }, 2500);
    return () => clearInterval(interval);
  }, [nextBanner]);

  // User guess handler
  const handleGuess = guess => {
    if (guess === bannerDisplayName(nextBanner)) {
      setStreak(streak + 1);
      setMessage("Correct! 🎉");
    } else {
      setStreak(0);
      setMessage(`Wrong! It was ${bannerDisplayName(nextBanner)}.`);
    }
    setCurrentBanner(nextBanner);
    setNextBanner(getRandomBanner(nextBanner));
    setAnimate(true);
    setTimeout(() => setAnimate(false), 400);
  };

  // Responsive style
  const bannerStyle = {
    margin: "auto",
    width: "90vw",
    maxWidth: 400,
    height: 120,
    background: currentBanner,
    border: "3px solid #333",
    borderRadius: 18,
    transition: "background 0.5s, transform 0.4s",
    transform: animate ? "scale(1.05) rotate(-2deg)" : "none",
    boxShadow: "0 8px 24px rgba(0,0,0,0.15)"
  };

  return (
    <div className="banner-guess-root">
      <h2>Creative Color Banner Guess</h2>
      <div style={bannerStyle} />
      <div className="button-group">
        {[...new Set([
          ...SOLID_COLORS.map(c => bannerDisplayName(c)),
          "Gradient",
          "Wild Card"
        ])].map(name => (
          <button
            key={name}
            className="color-btn"
            onClick={() => handleGuess(name)}
          >
            {name}
          </button>
        ))}
      </div>
      <p className="streak">Streak: {streak}</p>
      <div className="message">{message}</div>
      {/* Responsive CSS */}
      <style>{`
        .banner-guess-root {
          text-align: center;
          padding: 3vw 1vw;
        }
        h2 {
          font-size: calc(1.5rem + 1vw);
        }
        .button-group {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          margin: 18px 0 8px 0;
          gap: 12px;
        }
        .color-btn {
          font-size: 1.1rem;
          padding: 10px 22px;
          border-radius: 8px;
          border: none;
          background: #222;
          color: #fff;
          cursor: pointer;
          transition: background 0.2s, color 0.2s;
        }
        .color-btn:hover {
          background: #fff;
          color: #222;
          border: 1.5px solid #222;
        }
        .streak {
          font-size: 1.2rem;
          margin: 10px 0 0 0;
        }
        .message {
          min-height: 32px;
          font-weight: bold;
          font-size: 1.1rem;
          margin-top: 5px;
        }
        @media (max-width: 600px) {
          .banner-guess-root {
            padding: 2vw 1vw;
          }
          .button-group {
            flex-direction: column;
            gap: 8px;
          }
          .color-btn {
            width: 90vw;
            max-width: 340px;
            font-size: 1rem;
          }
          .streak, .message {
            font-size: 1rem;
          }
        }
      `}</style>
    </div>
  );
}