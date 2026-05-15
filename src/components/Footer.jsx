import React from "react";
import "../css/Footer.css";
import logo from "../assets/footer/fo-logo.png"; 
import rightImg from "../assets/footer/f-logo.png"; 
import xIcon from "../assets/footer/twitter.png";
import instaIcon from "../assets/footer/insta.png";
import telegramIcon from "../assets/footer/tele.png";
import YTIcon from "../assets/footer/yt.png";
import fbIcon from "../assets/footer/fb.png";
export default function Footer() {
  return (
    <div className="footer-container">
      <div className="footer-main">
        {/* LEFT SECTION */}
        <div className="footer-left">
          <img src={logo} className="footer-logo" alt="logo" />

          <p className="footer-desc">
            Aerux is a next-generation Web3 platform that unifies entertainment, 
            education, and earning into one decentralized ecosystem. Built on 
            blockchain and powered entirely by smart contracts, Aerux empowers 
            users to watch, learn, and earn crypto rewards with total transparency 
            and zero central control.
          </p>

          <div className="footer-social">
            <a href="https://x.com/AeruxToken">
            <img src={xIcon} alt="x" />
            </a>
            <a href="https://www.instagram.com/aerux_token/">
            <img src={instaIcon} alt="instagram" />
            </a>
            <a href="https://t.me/AeruxOfficial">
            <img src={telegramIcon} alt="telegram" />
          </a>
          <a href="https://www.youtube.com/@AeruxURX">
            <img src={YTIcon} alt="youtube" />
          </a>
          <a href="https://www.facebook.com/people/Aerux-Token/pfbid024K2UmVYCi8RS6Rt4HUVtrNGkz7bjA3LVaWuiUhkGESzvfFwFPznpHUAaYC4yicAhl/?sk=about">
            <img src={fbIcon} alt="facebook" />
          </a>
          </div>
        </div>

        {/* CENTER COLUMNS */}
        <div className="footer-center">
          <div className="footer-col">
            <h4>Pages</h4>
            <a href="/">Home</a>
            <a href="#about">About</a>
            <a href="#tokenomics">Tokenomics</a>
          </div>

          <div className="footer-col">
            <h4>RESOURCES</h4>
            <a href="https://aerux.gitbook.io/aerux-docs">Whitepaper</a>
            <a href="/presale">Buy Now</a>
          </div>

          <div className="footer-col">
            <h4>IMPORTANT</h4>
            <a href="/#usecase">Usecase</a>
            <a href="/#roadmap">Roadmap</a>
            <div id="google_translate_element"></div>
          </div>

          <div className="footer-col">
            <h4>LEGAL</h4>
            <a href="/terms-and-conditions">Terms and Conditions</a>
            <a href="/privacy-policy">Privacy Policy</a>
            <a href="/disclaimer">Disclaimer</a>
            <a href="/contact">Contact Us</a>
          </div>
        </div>

        <div className="footer-spacer"></div>

        {/* RIGHT IMAGE */}
        <div className="footer-right">
          <img src={rightImg} alt="aerux-glow" />
        </div>
      </div>

      {/* COPYRIGHT SECTION */}
      <div className="footer-copyright">
        @2025 website. All Rights Reserved.
      </div>

    </div>

    
  );
}
