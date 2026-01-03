

import React, { useState } from "react";
import "../css/Contact.css";
import "../components/btn/ClipButton.css";
import logo from "../assets/logo/address.png";


export default function ContractAddress() {
  const address = "0xabcdefabcdefabcdefabcdefabcdefabcd";
  const [copied, setCopied] = useState(false);

  const copyAddress = () => {
    navigator.clipboard.writeText(address);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="main">
    <div className="contract-section">

      {/* OUTER FUTURISTIC BORDER FRAME */}
      <div className="contract-frame">
        <div className="contract-left">
          <img
            src={logo}
            className="contract-logo"
            alt="logo"
          />
        </div>

        {/* LEFT LOGO */}

        {/* RIGHT CONTENT */}
        <div className="contract-right">
          <h2 className="contract-title">
            CONTRACT <span>ADDRESS</span>
          </h2>

          <div className="address-box">
            {address}
          </div>

          <div className="clip-btn-wrapper">
            <button className="clip-btn" onClick={copyAddress}>
              {copied ? "Copied!" : <>Copy <span> Address</span></>}
            </button>
          </div>

          {/* <button className="clip-btn" onClick={copyAddress}>
            {copied ? "Copied!" : <>Copy <span> Address</span></>}
          </button> */}

        </div>

      </div>
    </div>
    </div>
  );
}
