
import React, { useState, useEffect, useContext } from "react";
import "./style/Login.css";
import { ThemeContext } from "../Context/ThemeContext";

import logoDark from "../../src/assets/HeroHeader/logo_dark.png";
import logoLight from "../../src/assets/HeroHeader/logo_light.png";

import bgVideoDark from "../../src/assets/HeroHeader/bg_dark.mp4";
import bgVideoLight from "../../src/assets/HeroHeader/presale.mp4";

import underlineDark from "../../src/assets/HeroHeader/underline_dark.png";
import underlineLight from "../../src/assets/HeroHeader/underline_light.png";

import robo from "../../src/assets/Login/robo.png";
// import emailIcon from "../../src/assets/login/mail.png";
import emailIcon from "../../src/assets/Login/mail.png"
import eyeIcon from "../../src/assets/Login/eye.png";

import { useNavigate } from "react-router-dom";
import { login, sendVerifyOtp } from "../Api/authApi";

const Login = () => {
  const navigate = useNavigate();
  const { theme, setTheme } = useContext(ThemeContext);

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showHeader, setShowHeader] = useState(true);
  const [lastScroll, setLastScroll] = useState(0);
  const [activeMenu, setActiveMenu] = useState("HOME");

  // 🔐 Login states
  const [emailValue, setEmailValue] = useState("");
  const [passwordValue, setPasswordValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showResendOtp, setShowResendOtp] = useState(false);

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

  // ✅ LOGIN SUBMIT FUNCTION (CORRECT PLACE)
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!emailValue || !passwordValue) {
      setError("Email & Password are required");
      return;
    }

    try {
      setLoading(true);

      const res = await login({
        email: emailValue,
        password: passwordValue,
      });

      console.log("Login Success:", res.data);
      
      // Store token
      localStorage.setItem("token", res.data.token);

      // Check if email is specifically "urxaerux@gmail.com", redirect accordingly
      if (res.data.user?.email === "urxaerux@gmail.com") {
        // Redirect to Dashboard if email is urxaerux@gmail.com
        navigate("/user/dashboard", { replace: true });
      } else {
        // Redirect to home page for other emails
        navigate("/", { replace: true });
      }
    } catch (error) {
      // Handle 403 - User not verified
      if (error.response?.status === 403 && error.response?.data?.verified === false) {
        setError("Your account is not verified. Please verify your email to login.");
        setShowResendOtp(true);
      } else {
        const errorMessage = error.response?.data?.message || "Login failed. Please try again.";
        setError(errorMessage);
        setShowResendOtp(false);
      }
      console.error("Login Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (!emailValue) {
      setError("Please enter your email first");
      return;
    }

    try {
      setLoading(true);
      setError("");
      const res = await sendVerifyOtp(emailValue);
      setError("Verification OTP sent to your email. Please check your inbox.");
      setShowResendOtp(false);
      alert(res.data.message || "OTP sent successfully!");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to send OTP. Please try again.");
      console.error("Resend OTP Error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`hero-wrap ${theme === "dark" ? "dark" : "light"}`}>
      <div className="frame-container">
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
                <li key={item.name}>
                  <a href={item.link}>{item.name}</a>
                  <img src={underlineSVG} className="underline-svg" alt="" />
                </li>
              ))}
            </ul>

            <div className="logo-holder">
              <img src={theme === "dark" ? logoDark : logoLight} alt="logo" />
            </div>

            <div className="nav-right">
              <ul>
                {menuRight.map((item) => (
                  <li key={item.name}>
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
        </header>

        <div className="card-wrapper">
          <div className="left-section">
            <img src={robo} alt="robot" className="robo-image" />
          </div>

          <div className="right-card-wrapper">
            <div className="right-card_">
              <h2 className="card-heading_">Sign In</h2>

              <div className="login-card">
                <form onSubmit={handleLogin}>
                  <label>Email</label>
                  <div className="input-group">
                    <span className="icon">
                      <img src={emailIcon} alt="email icon" />
                    </span>
                    <input
                      type="email"
                      placeholder="Enter your email"
                      value={emailValue}
                      onChange={(e) => {
                        setEmailValue(e.target.value);
                        setError("");
                      }}
                    />
                  </div>

                  <label>Password</label>
                  <div className="input-group">
                    <span className="icon">
                      <img src={eyeIcon} alt="password icon" />
                    </span>
                    <input
                      type="password"
                      placeholder="Enter your password"
                      value={passwordValue}
                      onChange={(e) => {
                        setPasswordValue(e.target.value);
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
                      {showResendOtp && (
                        <div style={{ marginTop: "10px" }}>
                          <button
                            type="button"
                            onClick={handleResendOtp}
                            disabled={loading}
                            style={{
                              padding: "8px 16px",
                              backgroundColor: "#00c6ff",
                              color: "white",
                              border: "none",
                              borderRadius: "5px",
                              cursor: loading ? "not-allowed" : "pointer",
                              fontSize: "14px",
                              opacity: loading ? 0.7 : 1
                            }}
                          >
                            {loading ? "Sending..." : "Resend Verification OTP"}
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="options">
                    <label className="remember">
                      <input type="checkbox" /> Remember Me
                    </label>
                    <a href="/forgot" className="forgot">
                      Forgot Password?
                    </a>
                  </div>

                  <button
                    type="submit"
                    className="login-btn"
                    disabled={loading}
                  >
                    {loading ? "Signing in..." : "Sign in"}
                  </button>

                  <p className="signup-text">
                    Don’t have an account? <span>Sign up here</span>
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

export default Login;

