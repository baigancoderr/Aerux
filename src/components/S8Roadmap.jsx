import React, { useContext, useEffect, useState } from "react";
import { ThemeContext } from "../Context/ThemeContext";
import "../css/S8Roadmap.css";

import roadmapDark from "../assets/roadmap/roadmap.png";
import roadmapLight from "../assets/roadmap/roadmap_light.png";

function S8Roadmap() {
  const { theme } = useContext(ThemeContext);

  const [index, setIndex] = useState(0); // rotation index 0–3

  // 🔁 Auto rotation every 3 sec
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % 4);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const phases = [
    {
      number: "Q3",
      title: "2026 - Expansion & Governance",
      desc: "Launch DAO governance, expand globally, integrate whitelabel OTT solutions, and explore metaverse-based learning."
    },
    {
      number: "Q4",
      title: "2025 - Foundation",
      desc: "Launch URX token, deploy smart contracts, release MVP, and integrate secure wallet connectivity globally."
    },
    {
      number: "Q1",
      title: "2026 - Public Launch",
      desc: "Open platform globally, list URX on DEX, activate affiliate system, and onboard creators with premium content."
    },
    {
      number: "Q2",
      title: "2026 - Ecosystem Growth",
      desc: "Introduce NFT certifications, staking pools, tipping features, and AI recommendations to boost engagement and rewards."
    }
  ];

  // 🔄 Proper swapped array for UI
  const rotatedPhases = [
    phases[index],
    phases[(index + 1) % 4],
    phases[(index + 2) % 4],
    phases[(index + 3) % 4],
  ];

  return (
    <div id="roadmap" className={`roadmap ${theme}`}>
      <h2 className="roadmap-title">
        Roadmap of <span>AERUX</span>
      </h2>

      <div className="roadmap-container">
        <div className="roadmap-left">
          {rotatedPhases.map((p, i) => (
            <div key={i} className={`phase phase${i + 1}`}>
              <div className="phase-number">{p.number}</div>
              <div className="phase-content">
                <h3>{p.title}</h3>
                <ul>
                  <li>{p.desc}</li>
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="roadmap-right">
          <img
            src={theme === "dark" ? roadmapDark : roadmapLight}
            alt="roadmap"
          />
        </div>
      </div>
    </div>
  );
}

export default S8Roadmap;
