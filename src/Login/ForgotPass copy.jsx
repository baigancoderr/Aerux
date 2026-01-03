import React, { useState, useEffect, useContext } from "react";
// import "../../css/HeroHeader.css";
// import "./Presale.css";
import "./style/ForgotPass.css";
import { ThemeContext } from "../Context/ThemeContext";


import logoDark from "../../src/assets/HeroHeader/logo_dark.png";
import logoLight from "../../src/assets/HeroHeader/logo_light.png";

import robotDark from "../../src/assets/HeroHeader/heroimg.png";
import robotLight from "../../src/assets/HeroHeader/heroimg.png";

import bgVideoDark from "../../src/assets/HeroHeader/bg_dark.mp4";
import bgVideoLight from "../../src/assets/HeroHeader/presale.mp4";

import twitterLight from "../../src/assets/HeroHeader/social/twitter_light.png";
import discLight from "../../src/assets/HeroHeader/social/discoed_light.png";
import instaLight from "../../src/assets/HeroHeader/social/instagram_light.png";

import twitterIcon from "../../src/assets/HeroHeader/social/twitter light.png";
import discIcon from "../../src/assets/HeroHeader/social/desc.png";
import instaIcon from "../../src/assets/HeroHeader/social/instalight.png";

import underlineDark from "../../src/assets/HeroHeader/underline_dark.png";
import underlineLight from "../../src/assets/HeroHeader/underline_light.png";

import robo from "../../src/assets/Login/robo-reset.png";

import email from "../../src/assets/Login/mail.png";
import eye from "../../src/assets/Login/eye.png";
import { Navigate } from "react-router-dom";


const PassChange = () => {

   const navigate = useNavigate();
  // const { theme } = useContext(ThemeContext);

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showHeader, setShowHeader] = useState(true);
  const [lastScroll, setLastScroll] = useState(0);
  const [activeMenu, setActiveMenu] = useState("HOME");
   const { theme, toggleTheme } = useContext(ThemeContext);

  const { setTheme } = useContext(ThemeContext);
     useEffect(() => {
    setTheme("dark");
  }, []);
 
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  const underlineSVG = theme === "dark" ? underlineDark : underlineLight;


  const menuLeft = [
    { name: "HOME", link: "/" },
    { name: "ABOUT US", link: "/#about" },
    { name: "USECASE", link: "/#usecase" },
    { name: "TOKENOMICS", link: "/#tokenomics" },
  ];

  const menuRight = [
    { name: "ROADMAP", link: "/#roadmap" },
    // { name: "PRESALE", link: "/presale" },
    
   
  ];

  const fullMenu = [...menuLeft, ...menuRight];


 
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

  
  useEffect(() => {
    
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 30);
    
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate.getTime() - now;
      
      if (distance > 0) {
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);



  return (
    <div className={`hero-wrap ${theme === "dark" ? "dark" : "light"}`}>
      <div className="frame-container">

      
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


       
        <video
          className="bg-video"
          autoPlay
          loop
          muted
          playsInline
          src={theme === "dark" ? bgVideoDark : bgVideoLight}
        />


       
        <header className={`site-header ${showHeader ? "visible" : "hidden"}`}>

          <div className="header-inner">

            
            <ul className="nav-left">
              {menuLeft.map((item) => (
                <li
                  key={item.name}
                  className={activeMenu === item.name ? "active" : ""}
                  onClick={() => setActiveMenu(item.name)}
                >
                  <a href={item.link}>{item.name}</a>
                  <img src={underlineSVG} className="underline-svg" alt="" />
                </li>
              ))}
            </ul>

           
            <div className="logo-holder">
              <img src={theme === "dark" ? logoDark : logoLight} alt="logo" />
            </div>

            
            <div className="nav-right">
              <ul className="nav-right-list">
                {menuRight.map((item) => (
                  <li
                    key={item.name}
                    className={activeMenu === item.name ? "active" : ""}
                    onClick={() => setActiveMenu(item.name)}
                  >
                    <a href={item.link}>{item.name}</a>
                    <img src={underlineSVG} className="underline-svg" alt="" />
                  </li>
                ))}
              </ul>
                
         
              <a href="/presale" className="buy-btn">
                Buy <span>URX</span>
              </a>

            </div>
             
          </div>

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

            <a href="/presale" className="buy-btn">
                Buy <span>URX</span>
              </a>
          </div>


         
          <div className={`mobile-menu ${isMenuOpen ? "open" : ""}`}>
            <ul>
              {fullMenu.map((item) => (
                <li
                  key={item.name}
                  className={activeMenu === item.name ? "active" : ""}
                  onClick={() => {
                    setActiveMenu(item.name);
                    setIsMenuOpen(false);
                  }}
                >
                  <a href={item.link}>{item.name}</a>
                  <img src={underlineSVG} className="underline-svg" alt="" />
                </li>
              ))}
            </ul>
          </div>

        </header>


<div className="card-wrapper">

      <div className="left-section">
        
       
<img src={robo} alt="robot" className="robo-image" />

    
      </div>  

      <div className="right-card-wrapper">
  <div className="right-card">
    <h2 className="card-heading_">
      Reset  Password
    </h2>

    {/* <div className="timer-container">
      <div className="timer-border-wrapper">
        <div className="timer-wrapper">
          <div className="timer-box">
            <div className="time"><span>{timeLeft.days}</span></div>
            <div className="timer-colon">:</div>
            <div className="time"><span>{timeLeft.hours}</span></div>
            <div className="timer-colon">:</div>
            <div className="time"><span>{timeLeft.minutes}</span></div>
            <div className="timer-colon">:</div>
            <div className="time"><span>{timeLeft.seconds}</span></div>
          </div>
        </div>
      </div>
      <div className="timer-labels">
        <p>Days</p>
        <p>Hours</p>
        <p>Minutes</p>
        <p>Sec</p>
      </div>
    </div> */}

    <p className="card-desc">
     {/* <h3>Welcome back!</h3>  */}
Forgot your password? No worries! Enter your email below, and we’ll send you instructions to reset it.</p> <div className="login-card__">
        <form>



          <div className="fp-wrapper">
      <div className="fp-card">
        <form className="fp-form">

          {/* Email */}
          <label className="fp-label">Your Email Address</label>
          <div className="fp-input-box">
            <span className="fp-icon"><img src={email} alt="email icon" /></span>
            <input
              type="email"
              className="fp-input"
              placeholder="Enter your email"
            />
          </div>

          {/* Actions */}
          <div className="fp-action-row">
            <button type="submit" className="fp-send-btn"  onClick={() => navigate("/forgototp")}
        style={{ cursor: "pointer" }}>
              Send OTP
            </button>

            <span className="fp-back-link">
              Return to Login
            </span>
          </div>

          {/* Footer */}
          <div className="fp-footer-links">
            <span>Privacy and Policy</span>
            <span>Terms and Condition</span>
          </div>

          <p className="fp-copy">
            © 2025 Aerux. All Rights Reserved.
          </p>

        </form>
      </div>
    </div>


        </form>
      </div>
    
  </div>
</div>


    </div>



          <div className="vertical-brand">A E R U X</div>

         
      </div>
    </div>
  );
};

export default PassChange;

