import React, { useState, useEffect, useContext } from "react";
// import "../../css/HeroHeader.css";
// import "./Presale.css";
import "./style/Forgototp.css";
import { ThemeContext } from "../Context/ThemeContext";
import { useNavigate } from "react-router-dom";
import { forgotPasswordOtp, verifyForgotPasswordOtp } from "../Api/authApi";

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

import robo from "../../src/assets/Login/robo-reset.png";

import email from "../../src/assets/Login/mail.png";
// import eye from "../../src/assets/Login/eye.png";
const Forgototp = () => {
  const navigate = useNavigate();
  // const { theme } = useContext(ThemeContext);

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showHeader, setShowHeader] = useState(true);
  const [lastScroll, setLastScroll] = useState(0);
  const [activeMenu, setActiveMenu] = useState("HOME");
  const { theme, setTheme } = useContext(ThemeContext);
  
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [timer, setTimer] = useState(0);

  // Get email from localStorage
  useEffect(() => {
    const storedEmail = localStorage.getItem("forgotPasswordEmail");
    if (storedEmail) {
      setEmail(storedEmail);
    } else {
      // If no email found, redirect back to forgot password page
      navigate("/forgot");
    }
  }, [navigate]);

  // Resend OTP timer
  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  const handleResendOtp = async () => {
    if (timer > 0) return;
    
    setLoading(true);
    setError("");
    setMessage("");

    try {
      const response = await forgotPasswordOtp(email);
      setMessage(response.data.message || "OTP resent successfully");
      setTimer(60); // 60 seconds cooldown
    } catch (err) {
      setError(
        err.response?.data?.message || 
        "Failed to resend OTP. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // const { setTheme } = useContext(ThemeContext);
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

  // const menuRight = [
  //   { name: "ROADMAP", link: "/#roadmap" },
  //   // { name: "PRESALE", link: "/presale" },
    
   
  // ];

  // const fullMenu = [...menuLeft, ...menuRight];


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

  
  // useEffect(() => {
    
  //   const targetDate = new Date();
  //   targetDate.setDate(targetDate.getDate() + 30);
    
  //   const timer = setInterval(() => {
  //     const now = new Date().getTime();
  //     const distance = targetDate.getTime() - now;
      
  //     if (distance > 0) {
  //       const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  //       const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  //       const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  //       const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
  //       setTimeLeft({ days, hours, minutes, seconds });
  //     } else {
  //       setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  //     }
  //   }, 1000);

  //   return () => clearInterval(timer);
  // }, []);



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
      Reset Password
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
    Enter the OTP sent to your email address to continue with password reset.</p> 
    <div className="login-card__">
      <div className="fp-wrapper">
        <div className="fp-card">
          <form 
            className="fp-form"
            onSubmit={async (e) => {
            e.preventDefault();
            console.log("📝 Form submitted");
            console.log("📧 Email:", email);
            console.log("🔢 OTP:", otp);
            console.log("📏 OTP Length:", otp?.length);
            
            if (!otp || otp.length !== 6) {
              console.log("❌ OTP validation failed");
              setError("Please enter a valid 6-digit OTP");
              return;
            }

            if (!email) {
              console.log("❌ Email missing");
              setError("Email is required");
              return;
            }

            setLoading(true);
            setError("");
            setMessage("");

            try {
              console.log("🚀 Calling verifyForgotPasswordOtp API...");
              console.log("📤 Request data:", { email, otp });
              
              // Verify OTP with backend
              const response = await verifyForgotPasswordOtp({ email, otp });
              
              console.log("✅ OTP Verification Response:", response.data);
              setMessage(response.data.message || "OTP verified successfully");
              
              // Store OTP and email for next step
              localStorage.setItem("forgotPasswordOtp", otp);
              
              // Navigate to reset password page after success
              setTimeout(() => {
                console.log("🔄 Navigating to /continue");
                navigate("/continue");
              }, 1000);
            } catch (err) {
              console.error("❌ OTP Verification Error:", err);
              console.error("📋 Error Response:", err.response);
              console.error("📋 Error Data:", err.response?.data);
              setError(
                err.response?.data?.message || 
                err.message ||
                "Invalid OTP. Please try again."
              );
            } finally {
              setLoading(false);
            }
          }}
        >

          {/* Email Display */}
          <label className="fp-label">Email</label>
          <div className="fp-input-box">
            <span className="fp-icon"><img src={email} alt="email icon" /></span>
            <input
              type="email"
              className="fp-input"
              value={email}
              readOnly
              style={{ cursor: "not-allowed", opacity: 0.7 }}
            />
          </div>

          {/* OTP */}
          <label className="fp-label">Enter OTP</label>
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
          <div className="fp-input-box">
            <span className="fp-icon"><img src={email} alt="otp icon" /></span>
            <input
              type="text"
              className="fp-input"
              placeholder="Enter 6-digit OTP"
              value={otp}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, "").slice(0, 6);
                setOtp(value);
                setError("");
              }}
              maxLength={6}
              required
              disabled={loading}
            />
          </div>

          {/* Resend OTP */}
          <div style={{ marginBottom: "15px", fontSize: "14px", textAlign: "center" }}>
            <span 
              onClick={handleResendOtp}
              style={{ 
                cursor: timer > 0 || loading ? "not-allowed" : "pointer",
                color: timer > 0 || loading ? "#888" : "#00d6ff",
                textDecoration: "underline"
              }}
            >
              {timer > 0 ? `Resend OTP in ${timer}s` : "Resend OTP"}
            </span>
          </div>

          {/* Actions */}
          <div className="fp-action-row">
            <button 
              type="submit" 
              className="fp-send-btn"
              disabled={loading || otp.length !== 6}
              style={{ 
                cursor: (loading || otp.length !== 6) ? "not-allowed" : "pointer",
                opacity: (loading || otp.length !== 6) ? 0.7 : 1
              }}
            >
              {loading ? "Verifying..." : "Verify OTP"}
            </button>

            <span 
              className="fp-back-link"
              onClick={() => navigate("/signin")}
              style={{ cursor: "pointer" }}
            >
            Return To Login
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

export default Forgototp;

