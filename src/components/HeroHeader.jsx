import React, { useState, useEffect, useContext } from "react";
import "../css/HeroHeader.css";
import { ThemeContext } from "../Context/ThemeContext";


import logoDark from "../assets/HeroHeader/logo_dark.png";
import logoLight from "../assets/HeroHeader/logo_light.png";

import robotDark from "../assets/HeroHeader/heroimg.png";
import robotLight from "../assets/HeroHeader/heroimg.png";

import bgVideoDark from "../assets/HeroHeader/bg_dark.mp4";
import bgVideoLight from "../assets/HeroHeader/bg_light.mp4";

import twitterLight from "../assets/HeroHeader/social/twitter_light.png";
import YTLight from "../assets/HeroHeader/social/yt1.png";
import instaLight from "../assets/HeroHeader/social/instagram_light.png";

import twitterIcon from "../assets/HeroHeader/social/twitter light.png";
import YTIcon from "../assets/HeroHeader/social/yt.png";
import instaIcon from "../assets/HeroHeader/social/instalight.png";
import fbLight from "../assets/HeroHeader/social/fb.png";
import fbIcon from "../assets/HeroHeader/social/fb1.png";

import underlineDark from "../assets/HeroHeader/underline_dark.png";
import underlineLight from "../assets/HeroHeader/underline_light.png";
import { useTranslation } from "react-i18next";
import { href } from "react-router-dom";
// import { FaTelegramPlane } from "react-icons/fa";
import { FaTelegramPlane, FaFacebookF } from "react-icons/fa";





const HeroHeader = () => {

  const { theme } = useContext(ThemeContext);

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showHeader, setShowHeader] = useState(true);
  const [lastScroll, setLastScroll] = useState(0);
  const [activeMenu, setActiveMenu] = useState("HOME");



const { t } = useTranslation("menu");



  const underlineSVG = theme === "dark" ? underlineDark : underlineLight;


  


  const menuLeft = [
  { key: "home", link: "/" },
  { key: "about", link: "#about" },
  { key: "usecase", link: "#usecase" },
  { key: "tokenomics", link: "#tokenomics" },
];


  

  const menuRight = [
  { key: "roadmap", link: "#roadmap" },
  { key: "contact", link: "/contact" },
  //  { key: "SignIn", link: "/login" },
];


  const fullMenu = [...menuLeft, ...menuRight];


  /* Header scroll hide/show */
  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      if (y < lastScroll) setShowHeader(true);
      else setShowHeader(false);
      setLastScroll(y <= 0 ? 0 : y);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScroll]);



  return (
    <div className={`hero-wrap ${theme === "dark" ? "dark" : "light"}`}>
      <div className="frame-container">

        {/* Outer Frame SVG */}
        <svg className="frame-svg" viewBox="0 0 1400 760" preserveAspectRatio="none">
          <defs>
            <linearGradient id="gStroke" x1="0%" x2="100%">
              <stop offset="0%" stopColor="#00d6ff" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#00a6ff" stopOpacity="0.15" />
            </linearGradient>
          </defs>

          <rect x="6" y="6" width="1388" height="748" rx="20"
            fill="none" stroke="url(#gStroke)" strokeWidth="2" />
        </svg>


        {/* BACKGROUND VIDEO */}
        <video
          className="bg-video"
          autoPlay
          loop
          muted
          playsInline
          src={theme === "dark" ? bgVideoDark : bgVideoLight}
        />


        {/* HEADER */}
        <header className={`site-header ${showHeader ? "visible" : "hidden"}`}>

          <div className="header-inner">

            {/* LEFT MENU */}
            <ul className="nav-left">
             
              {menuLeft.map((item) => (
  <li
    key={item.key}
    className={activeMenu === item.key ? "active" : ""}
    onClick={() => setActiveMenu(item.key)}
  >
    <a href={item.link}>{t(item.key)}</a>
    <img src={underlineSVG} className="underline-svg" alt="" />
  </li>
))}

            </ul>

            {/* LOGO */}
            <div className="logo-holder">
              <img src={theme === "dark" ? logoDark : logoLight} alt="logo" />
            </div>

           
            <div className="nav-right">
  <ul className="nav-right-list">
  
    {menuRight.map((item) => (
  <li
    key={item.key}
    className={activeMenu === item.key ? "active" : ""}
    onClick={() => setActiveMenu(item.key)}
  >
    <a href={item.link}>{t(item.key)}</a>
    <img src={underlineSVG} className="underline-svg" alt="" />
  </li>
))}

  
    
  </ul>

  <a href="../signin" className="buy-btn">
    {/* Buy <span>URX</span> */}
    {t("Sign")} <span>{t("In")}</span>

  </a>
</div>


            
          </div>


          {/* MOBILE HEADER */}
          <div className="header-mobile">
          
                <div 
                  className="hamburger" 
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                  {isMenuOpen ? "✖" : "☰"}
                </div>
            <div className="logo-mobile">
              <img src={theme === "dark" ? logoDark : logoLight} alt="logo mobile" />
            </div>

           

            <a href="/signin" className="buy-btn">
                {t("Sign")} <span>{t("In")}</span>
              </a>
          </div>


         
          <div className={`mobile-menu ${isMenuOpen ? "open" : ""}`}>
            <ul>
              {fullMenu.map((item) => (
                <li
                  key={item.key}
                  className={activeMenu === item.key ? "active" : ""}
                  onClick={() => {
                    setActiveMenu(item.key);
                    setIsMenuOpen(false);
                  }}
                >
                  <a href={item.link}>{t(item.key)}</a>
                  <img src={underlineSVG} className="underline-svg" alt="" />
                </li>
              ))}
            </ul>
          </div>

        </header>
        {/* HERO SECTION */}
        <section className="hero-section">
          <div className="hero-left">
            <img src={theme === "dark" ? robotDark : robotLight}
              alt="robot" className="robot-img" />
          </div>

          <div className="hero-center">
            <div className="hero-content">
              <h2 className="hero-sub">
                WATCH. LEARN. EARN. <span>OWN THE</span> <small>FUTURE</small>
              </h2>

              <p className="hero-desc">
                A next-generation Web3 token powering decentralized entertainment, e-learning, creator monetization, and affiliate rewards. Built for a transparent, scalable, and community-driven digital ecosystem.
              </p>

              <div className="hero-actions">
                <a href="/presale" className="btn primary">
                  Buy <span>URX</span>
                </a>
                <a href="https://aerux.gitbook.io/aerux-docs" className="btn secondary">
                  Whitepaper
                </a>
              </div>
            </div>
          </div>

          <div className="vertical-brand">A E R U X</div>

          <div className="floating-set" role="navigation" aria-label="social links">
           
           <a
  href="https://t.me/AeruxOfficial"
  target="_blank"
  rel="noreferrer"
  className="icon-btn"
  aria-label="Telegram"
>
  <FaTelegramPlane className="social-icon" />
</a>

           
           
          
            <a
              href="https://x.com/AeruxToken"
              target="_blank"
              rel="noreferrer"
              className="icon-btn"
              aria-label="Twitter"
            >
              <img src={theme === "dark" ? twitterIcon : twitterLight} alt="twitter" />
            </a> 

            <a
              href="https://www.youtube.com/@AeruxURX"
              target="_blank"
              rel="noreferrer"
              className="icon-btn"
              aria-label="YouTube"
            >
              <img src={theme === "dark" ? YTIcon : YTLight} alt="discord" />
            </a>

            <a
              href="https://www.instagram.com/aerux_token/"
              target="_blank"
              rel="noreferrer"
              className="icon-btn"
              aria-label="Instagram"
            >
              <img src={theme === "dark" ? instaIcon : instaLight} alt="instagram" />
            </a>

 {/* <a
              href="https://www.facebook.com/people/Aerux-Token/pfbid024K2UmVYCi8RS6Rt4HUVtrNGkz7bjA3LVaWuiUhkGESzvfFwFPznpHUAaYC4yicAhl/?sk=about"
              target="_blank"
              rel="noreferrer"
              className="icon-btn"
              aria-label="Instagram"
            >
              <img src={theme === "dark" ? fbIcon : fbLight} alt="instagram" />
            </a> */}


              <a
    href="https://www.facebook.com/people/Aerux/61585918590430/?rdid=xPAMb779qlreX2F4&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1HV5fzyBDx%2F"
    target="_blank"
    rel="noreferrer"
    className="icon-btn"
    aria-label="Facebook"
  >
    <FaFacebookF className="social-icon" />
  </a>


          </div>
        </section>


      </div>
    </div>
  );
};

export default HeroHeader;
