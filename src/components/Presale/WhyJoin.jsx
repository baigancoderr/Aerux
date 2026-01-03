import React from "react";
import "./WhyJoin.css";
import coinImg from "../../assets/presale/coin.png";

export default function WhyJoin() {
  return (
    <div className="whyjoin-container">

      {/* LEFT SIDE IMAGE */}
      <div className="whyjoin-left">
        <img src={coinImg} alt="Coin" />
      </div>

      {/* RIGHT SIDE CONTENT */}
      <div className="whyjoin-right">
        <h1 className="whyjoin-heading">Why Join The Pre-Seed Round</h1>

        <div className="whyjoin-cards">

          <div className="wj-card">
            <h3 className="wj-card-title">Lowest Entry Price</h3>
            <p className="wj-card-desc">
Secure AERUX tokens at the earliest and most discounted stage, giving you exclusive early access to our ecosystem            </p>
          </div>

          <div className="wj-card">
            <h3 className="wj-card-title">High ROI Potential</h3>
            <p className="wj-card-desc">
             With a strong diluted market cap and powerful future integrations, early investors benefit from maximum upside.
            </p>
          </div>

          <div className="wj-card">
            <h3 className="wj-card-title">Priority Access & Early Influence</h3>
            <p className="wj-card-desc">
           Pre-Seed investors become foundational contributors, influencing future development and strategic directions.
            </p>
          </div>

          <div className="wj-card">
            <h3 className="wj-card-title">Backed by Real Utility</h3>
            <p className="wj-card-desc">
              AERUX offers real utility with payments, growth, staking, and e-commerce—enhanced by AI and seamless transfers.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
