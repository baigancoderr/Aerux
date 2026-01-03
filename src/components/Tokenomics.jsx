import React, { useContext } from "react";
import { ThemeContext } from "../Context/ThemeContext";
import "../css/Tokenomics.css";

import tokenDark from "../assets/tokenomics/tokonomics.png";
import tokenLight from "../assets/tokenomics/tokonomics_light.png";

const tokenItems = [
  { label: "Token Name", value: "AERUX Token" },
  { label: "Symbol", value: "URX" },
  { label: "Network", value: "BEP 20" },
  { label: "Total Supply", value: "10 Billion" },
  { label: "Decimal", value: "18" }
];

export default function Tokenomics() {
  const { theme } = useContext(ThemeContext);

  return (
    <section id="tokenomics" className={`tokenomics-section ${theme}`}>
      <h2 className="token-heading">
        Tokenomics of <span>AERUX</span>
      </h2>

      {/* TOKEN IMAGE */}
      <div className="token-img-wrapper">
        <img
          src={theme === "dark" ? tokenDark : tokenLight}
          className="tokenomics-img"
          alt="tokenomics"
        />
      </div>

      {/* TOKENOMICS GRID */}
      <div className="token-visual-grid">
        {tokenItems.map((item, i) => (
          <div key={i} className="token-pair">
            <div className="token-label">{item.label}</div>

            {/* Connector */}
            <div className="connector"></div>

            <div className="token-value">{item.value}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
