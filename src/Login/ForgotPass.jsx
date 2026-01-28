import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import "./style/ForgotPass.css";
import { ThemeContext } from "../Context/ThemeContext";
import { forgotPasswordOtp } from "../Api/authApi";

/* Assets */
import logoDark from "../../src/assets/HeroHeader/logo_dark.png";
import logoLight from "../../src/assets/HeroHeader/logo_light.png";
import bgVideoDark from "../../src/assets/HeroHeader/bg_dark.mp4";
import bgVideoLight from "../../src/assets/HeroHeader/presale.mp4";
import underlineDark from "../../src/assets/HeroHeader/underline_dark.png";
import underlineLight from "../../src/assets/HeroHeader/underline_light.png";
import robo from "../../src/assets/Login/robo-reset.png";
import emaill from "../../src/assets/Login/mail.png";

const PassChange = () => {
  const navigate = useNavigate();
  const { theme, setTheme } = useContext(ThemeContext);

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showHeader, setShowHeader] = useState(true);
  const [lastScroll, setLastScroll] = useState(0);
  const [activeMenu, setActiveMenu] = useState("HOME");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    setTheme("dark");
  }, [setTheme]);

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
      setShowHeader(y < lastScroll);
      setLastScroll(y <= 0 ? 0 : y);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScroll]);

  return (
    <div className={`hero-wrap ${theme}`}>
      <div className="frame-container">

        {/* Background Video */}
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

          {/* MOBILE HEADER */}
          <div className="header-mobile">
            <div
              className="hamburger"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? "✖" : "☰"}
            </div>

            <div className="logo-mobile">
              <img src={theme === "dark" ? logoDark : logoLight} alt="logo" />
            </div>

            <a href="/presale" className="buy-btn">
              Buy <span>URX</span>
            </a>
          </div>

          {/* MOBILE MENU */}
          <div className={`mobile-menu ${isMenuOpen ? "open" : ""}`}>
            <ul>
              {fullMenu.map((item) => (
                <li
                  key={item.name}
                  onClick={() => {
                    setActiveMenu(item.name);
                    setIsMenuOpen(false);
                  }}
                >
                  <a href={item.link}>{item.name}</a>
                </li>
              ))}
            </ul>
          </div>
        </header>

<div className="card-wrapper-main">
        {/* RESET PASSWORD CARD */}
        <div className="card-wrapper">
          <div className="left-section">
            <img src={robo} alt="robot" className="robo-image" />
          </div>

          <div className="right-card-wrapper">
            <div className="right-card">
              <div className="heading-card-main">
              <h2 className="card-heading_">Reset Password</h2>
</div>
              <p className="card-desc">
                Forgot your password? Enter your email and we’ll send you an OTP.
              </p>

              <form
                className="fp-form"
                onSubmit={async (e) => {
                  e.preventDefault();
                  setLoading(true);
                  setError("");
                  setMessage("");

                  try {
                    const response = await forgotPasswordOtp(email);
                    setMessage(response.data.message || "Password reset OTP sent");
                    // Store email in localStorage for next steps
                    localStorage.setItem("forgotPasswordEmail", email);
                    // Navigate to OTP verification after a short delay
                    setTimeout(() => {
                      navigate("/forgototp");
                    }, 1500);
                  } catch (err) {
                    setError(
                      err.response?.data?.message || 
                      "Failed to send OTP. Please try again."
                    );
                  } finally {
                    setLoading(false);
                  }
                }}
              >
                <label className="fp-label">Your Email Address</label>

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
                  <span className="fp-icon">
                    <img src={emaill} alt="email" />
                  </span>
                  <input
                    type="email"
                    className="fp-input"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    disabled={loading}
                  />
                </div>

                <div className="fp-action-row">
                  <button 
                    type="submit" 
                    className="fp-send-btn"
                    disabled={loading}
                    style={{ cursor: loading ? "not-allowed" : "pointer", opacity: loading ? 0.7 : 1 }}
                  >
                    {loading ? "Sending..." : "Send OTP"}
                  </button>

                  <span
                    className="fp-back-link"
                    onClick={() => navigate("/signin")}
                  >
                    Return to Login
                  </span>
                </div>

                <div className="fp-footer-links">
                  <span>Privacy Policy</span>
                  <span>Terms & Conditions</span>
                </div>

                <p className="fp-copy">
                  © 2025 Aerux. All Rights Reserved.
                </p>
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
