import React, { useState, useEffect, useContext } from "react";
import "./style/PassChange.css";
import { ThemeContext } from "../Context/ThemeContext";

import logoDark from "../../src/assets/HeroHeader/logo_dark.png";
import logoLight from "../../src/assets/HeroHeader/logo_light.png";

import bgVideoDark from "../../src/assets/HeroHeader/bg_dark.mp4";
import bgVideoLight from "../../src/assets/HeroHeader/presale.mp4";

import underlineDark from "../../src/assets/HeroHeader/underline_dark.png";
import underlineLight from "../../src/assets/HeroHeader/underline_light.png";

import robo from "../../src/assets/Login/robo.png";

// import email from "../../src/assets/Login/mail.png";
import eye from "../../src/assets/Login/eye.png";
import emailll from "../../src/assets/Login/mail.png";

import { useNavigate } from "react-router-dom";
import { login } from "../Api/authApi";

const PassChange = () => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showHeader, setShowHeader] = useState(true);
  const [lastScroll, setLastScroll] = useState(0);
  const [activeMenu, setActiveMenu] = useState("HOME");
  const { theme, setTheme } = useContext(ThemeContext);

  // Login states
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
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

  const menuRight = [
    { name: "ROADMAP", link: "/#roadmap" },
  ];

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

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Email and password are required");
      return;
    }

    try {
      setLoading(true);
      const response = await login({ email, password });
      
      // Store token
      localStorage.setItem("token", response.data.token);
      
      // Check if email is specifically "urxaerux@gmail.com", redirect accordingly
      if (response.data.user?.email === "urxaerux@gmail.com") {
        // Redirect to Dashboard if email is urxaerux@gmail.com
        navigate("/user/dashboard", { replace: true });
      } else {
        // Redirect to home page for other emails
        navigate("/", { replace: true });
      }
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Please try again.");
      console.error("Login Error:", err);
    } finally {
      setLoading(false);
    }
  };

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
                <li key={item.name} className={activeMenu === item.name ? "active" : ""}
                    onClick={() => setActiveMenu(item.name)}>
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
                  <li key={item.name} className={activeMenu === item.name ? "active" : ""}
                      onClick={() => setActiveMenu(item.name)}>
                    <a href={item.link}>{item.name}</a>
                    <img src={underlineSVG} className="underline-svg" alt="" />
                  </li>
                ))}
              </ul>
              <a href="/signin" className="buy-btn">
                Sign<span> In</span>
              </a>
            </div>

           
          </div>

          <div className="header-mobile">
            <div className="hamburger" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? "✖" : "☰"}
            </div>
            <div className="logo-mobile">
              <img src={theme === "dark" ? logoDark : logoLight} alt="logo mobile" />
            </div>
            <a href="/presale" className="buy-btn">Buy <span>URX</span></a>
          </div>

          <div className={`mobile-menu ${isMenuOpen ? "open" : ""}`}>
            <ul>
              {fullMenu.map((item) => (
                <li key={item.name} className={activeMenu === item.name ? "active" : ""}
                    onClick={() => { setActiveMenu(item.name); setIsMenuOpen(false); }}>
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
            <div className="right-card_">
              <div className="heading-card-main">
              <h2 className="card-heading_">Sign In</h2>
              </div>
              <p className="card-desc">Welcome back!</p>
              <p className="card-desc">
                Access your account and manage your digital assets seamlessly.
              </p>

              <div className="login-card_">
                <div className="auth-container">
                  <div className="auth-box">
                    <form className="auth-form" onSubmit={handleLogin}>
                      <label className="auth-label">Email</label>
                      <div className="auth-input-group">
                        <span className="auth-icon"><img src={emailll} alt="email icon" /></span>
                        <input 
                          type="email" 
                          className="auth-input" 
                          placeholder="Enter your email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            setError("");
                          }}
                        />
                      </div>

                      <label className="auth-label">Password</label>
                      <div className="auth-input-group">
                        <span className="auth-icon"><img src={eye} alt="eye icon" /></span>
                        <input 
                          type="password" 
                          className="auth-input" 
                          placeholder="Enter your password"
                          value={password}
                          onChange={(e) => {
                            setPassword(e.target.value);
                            setError("");
                          }}
                        />
                      </div>

                      {/* Error Message */}
                      {error && (
                        <div style={{ 
                          color: "red", 
                          marginTop: "10px", 
                          marginBottom: "10px",
                          padding: "10px",
                          backgroundColor: "#ffebee",
                          borderRadius: "5px",
                          fontSize: "14px"
                        }}>
                          {error}
                        </div>
                      )}

                      <div className="auth-options">
                        <label className="auth-remember">
                          <input type="checkbox" />
                          Remember Me
                        </label>

                     <span className="auth-signup-link"
                              onClick={() => navigate("/forgot")}
                              style={{ cursor: "pointer" }}>
                          Forgot Password
                        </span>
                      </div>

                      <button 
                        type="submit" 
                        className="auth-submit-btn"
                        disabled={loading}
                        style={{ cursor: loading ? "not-allowed" : "pointer", opacity: loading ? 0.7 : 1 }}
                      >
                        {loading ? "Signing in..." : "Sign in"}
                      </button>

                      <p className="auth-signup-text">
                        Don’t have an account?
                        <span className="auth-signup-link"
                              onClick={() => navigate("/signup")}
                              style={{ cursor: "pointer" }}>
                          Sign up here
                        </span>
                      </p>

                      <div className="auth-footer-links">
                        <span>Privacy and Policy</span>
                        <span>Terms and Condition</span>
                      </div>

                      <p className="auth-copy">© 2025 Aruex. All Rights Reserved.</p>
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

export default PassChange;
