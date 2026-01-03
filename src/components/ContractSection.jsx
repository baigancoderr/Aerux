import React from "react";
import "../css/ContractSection.css";
import logo from "../assets/tokenomics/as.png";

export default function ContractSection() {
  const address = "0xabcdefabcdefabcdefabcdefabcdefabcdefabcd";

  const copyAddress = () => {
    navigator.clipboard.writeText(address);
    alert("Copied!");
  };

  return (
    <div className="contract-wrapper">

      {/* DESKTOP FLOATING IMAGE */}
      <div className="floating-img">
        <img src={logo} alt="token" />
      </div>

      {/* CLIPPED BORDER CARD */}
      <div className="contract-border">
        <div className="contract-inner">
          <div className="spaccc"></div>
          <div className="contract-text">

            {/* MOBILE IMAGE — only visible on small screens */}
            <div className="mobile-img">
              <img src={logo} alt="token" />
            </div>

            <h2 className="contract-heading">
              CONTRACT <span>ADDRESS</span>
            </h2>

            <div className="addr-border">
              <div className="addr-fill">{address}</div>
            </div>

            <div className="fancy-btn3" onClick={copyAddress}>
              <span className="fancy-btn3-inner">
                Copy <span className="gradr">Address</span>
              </span>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
