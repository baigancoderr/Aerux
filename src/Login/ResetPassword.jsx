import React, { useState, useEffect, useContext } from "react";
// import "../../css/HeroHeader.css";
// import "./Presale.css";
import "./style/ResetPass.css";
import { ThemeContext } from "../Context/ThemeContext";
import { useNavigate } from "react-router-dom";
import { resetPassword } from "../Api/authApi";


import logoDark from "../../src/assets/HeroHeader/logo_dark.png";
import logoLight from "../../src/assets/HeroHeader/logo_light.png";

// import robotDark from "../../src/assets/HeroHeader/heroimg.png";
// import robotLight from "../../src/assets/HeroHeader/heroimg.png";

import bgVideoDark from "../../src/assets/HeroHeader/bg_dark.mp4";
import bgVideoLight from "../../src/assets/HeroHeader/presale.mp4";

// import twitterLight from "../../src/assets/HeroHeader/social/twitter_light.png";
// import discLight from "../../src/assets/HeroHeader/social/discoed_light.png";
// import instaLight from "../../src/assets/HeroHeader/social/instagram_light.png";

// import twitterIcon from "../../src/assets/HeroHeader/social/twitter light.png";
// import discIcon from "../../src/assets/HeroHeader/social/desc.png";
// import instaIcon from "../../src/assets/HeroHeader/social/instalight.png";

import underlineDark from "../../src/assets/HeroHeader/underline_dark.png";
import underlineLight from "../../src/assets/HeroHeader/underline_light.png";

import robo from "../../src/assets/Login/robo-change.png";

import email from "../../src/assets/Login/mail.png";
import eye from "../../src/assets/Login/eye.png";
const ResetPassword = () => {
  const navigate = useNavigate();
  // const { theme } = useContext(ThemeContext);

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showHeader, setShowHeader] = useState(true);
  const [lastScroll, setLastScroll] = useState(0);
  const [activeMenu, setActiveMenu] = useState("HOME");
  const { theme, setTheme } = useContext(ThemeContext);
  
  const [emailValue, setEmailValue] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // Get email and OTP from localStorage
  useEffect(() => {
    const storedEmail = localStorage.getItem("forgotPasswordEmail");
    const storedOtp = localStorage.getItem("forgotPasswordOtp");
    
    if (storedEmail) {
      setEmailValue(storedEmail);
    }
    if (storedOtp) {
      setOtp(storedOtp);
    }
    
    // If no email or OTP found, redirect back
    if (!storedEmail || !storedOtp) {
      navigate("/forgot");
    }
  }, [navigate]);

  
     useEffect(() => {
    setTheme("dark");
  }, [setTheme]);
 
  // const [timeLeft, setTimeLeft] = useState({
  //   days: 0,
  //   hours: 0,
  //   minutes: 0,
  //   seconds: 0
  // });

  const underlineSVG = theme === "dark" ? underlineDark : underlineLight;


  const menuLeft = [
    { name: "HOME", link: "/" },
    { name: "ABOUT US", link: "/#about" },
    { name: "USECASE", link: "/#usecase" },
    { name: "TOKENOMICS", link: "/#tokenomics" },
  ];

  const menuRight = [{ name: "ROADMAP", link: "/#roadmap" }];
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

<div className="card-wrapper-main">
<div className="card-wrapper">

      <div className="left-section">
        
       
<img src={robo} alt="robot" className="robo-image" />

    
      </div>  

      <div className="right-card-wrapper">
  <div className="right-card">
    <div className="heading-card-main">
    <h2 className="card-heading_">
      Change Password
    </h2>
</div>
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
    Enter and confirm your new password to secure your account.
</p> 
    <div className="login-card__">
      <div className="rp-wrapper">
        <div className="rp-card">
          <form 
            className="rp-form"
            onSubmit={async (e) => {
            e.preventDefault();
            setError("");
            setMessage("");

            if (!newPassword || !confirmPassword) {
              setError("All fields are required");
              return;
            }

            if (newPassword !== confirmPassword) {
              setError("Passwords do not match");
              return;
            }

            if (newPassword.length < 6) {
              setError("Password must be at least 6 characters");
              return;
            }

            setLoading(true);
            try {
              const response = await resetPassword({
                email: emailValue,
                otp: otp,
                new_password: newPassword,
                confirm_password: confirmPassword,
              });

              setMessage(response.data.message || "Password reset successful!");
              
              // Clear localStorage
              localStorage.removeItem("forgotPasswordEmail");
              localStorage.removeItem("forgotPasswordOtp");
              
              // Redirect to login after success
              setTimeout(() => {
                navigate("/signin");
              }, 2000);
            } catch (err) {
              setError(
                err.response?.data?.message || 
                "Failed to reset password. Please try again."
              );
            } finally {
              setLoading(false);
            }
          }}
        >

          {/* Email (Read-only) */}
          <label className="rp-label">Your Email Address</label>
          <div className="rp-field">
            <span className="rp-icon"><img src={email} alt="" /></span>
            <input
              type="email"
              className="rp-input"
              value={emailValue}
              readOnly
              style={{ cursor: "not-allowed", opacity: 0.7 }}
            />
          </div>

          {/* OTP (Read-only) */}
          <label className="rp-label">OTP</label>
          <div className="rp-field">
            <span className="rp-icon"><img src={email} alt="" /></span>
            <input
              type="text"
              className="rp-input"
              value={otp}
              readOnly
              style={{ cursor: "not-allowed", opacity: 0.7 }}
            />
          </div>

          {error && (
            <div style={{ color: "#ff4444", marginBottom: "10px", fontSize: "14px" }}>
              {error}
            </div>
          )}
          {message && (
            <div style={{ color: "#00ff88", marginBottom: "10px", fontSize: "14px" }}>
              {message}
            </div>
          )}

          {/* New Password */}
          <label className="rp-label">New Password</label>
          <div className="rp-field">
            <span className="rp-icon"><img src={eye} alt="" /></span>
            <input
              type={showPassword ? "text" : "password"}
              className="rp-input"
              placeholder="New password (min. 6 characters)"
              value={newPassword}
              onChange={(e) => {
                setNewPassword(e.target.value);
                setError("");
              }}
              disabled={loading}
              required
              autoComplete="new-password"
            />
            <span 
              onClick={() => setShowPassword(!showPassword)}
              style={{ cursor: "pointer", marginLeft: "10px" }}
            >
              👁️
            </span>
          </div>

          {/* Confirm Password */}
          <label className="rp-label">Confirm New Password</label>
          <div className="rp-field">
            <span className="rp-icon"><img src={eye} alt="eye icon" /></span>
            <input
              type={showConfirmPassword ? "text" : "password"}
              className="rp-input"
              placeholder="Confirm password"
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value);
                setError("");
              }}
              disabled={loading}
              required
              autoComplete="new-password"
            />
            <span 
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              style={{ cursor: "pointer", marginLeft: "10px" }}
            >
              👁️
            </span>
          </div>

          {/* Actions */}
          <div className="rp-action-row">
            <button 
              type="submit" 
              className="rp-submit-btn"
              disabled={loading}
              style={{ 
                cursor: loading ? "not-allowed" : "pointer",
                opacity: loading ? 0.7 : 1
              }}
            >
              {loading ? "Resetting Password..." : "Reset Password"}
            </button>

            <span 
              className="rp-back"
              onClick={() => navigate("/signin")}
              style={{ cursor: "pointer" }}
            >
              Return to Login
            </span>
          </div>

          {/* Footer */}
          <div className="rp-footer-links">
            <span>Privacy and Policy</span>
            <span>Terms and Condition</span>
          </div>

          <p className="rp-copy">
            © 2025 Aerux. All Rights Reserved.
          </p>

          </form>
        </div>
      </div>
    </div>
    
  </div>
</div>


    </div>

</div>

          <div className="vertical-brand">A E R U X</div>

         
      </div>
    </div>
  );
};

export default ResetPassword;

