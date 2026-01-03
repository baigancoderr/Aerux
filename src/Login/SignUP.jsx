import React, { useState, useEffect, useContext } from "react";
// import "../../css/HeroHeader.css";
// import "./Presale.css";
import "./style/SignUp.css";
import { ThemeContext } from "../Context/ThemeContext";


import logoDark from "../../src/assets/HeroHeader/logo_dark.png";
import logoLight from "../../src/assets/HeroHeader/logo_light.png";

import bgVideoDark from "../../src/assets/HeroHeader/bg_dark.mp4";
import bgVideoLight from "../../src/assets/HeroHeader/presale.mp4";

import underlineDark from "../../src/assets/HeroHeader/underline_dark.png";
import underlineLight from "../../src/assets/HeroHeader/underline_light.png";

import robo from "../../src/assets/Login/robojoinus.png";

import email from "../../src/assets/Login/mail.png";
import eye from "../../src/assets/Login/eye.png";
import phone from "../../src/assets/Login/phone.png";
import contact from "../../src/assets/Login/contact.png";
import eyeopen from "../../src/assets/Login/eyeopen.png";

import { useNavigate } from "react-router-dom";
import { signup } from "../Api/authApi";

const SignUp = () => {
  // const { theme } = useContext(ThemeContext);
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showHeader, setShowHeader] = useState(true);
  const [lastScroll, setLastScroll] = useState(0);
  const [activeMenu, setActiveMenu] = useState("HOME");
  const { theme, setTheme } = useContext(ThemeContext);
  const [countries, setCountries] = useState([]);


  // const { setTheme } = useContext(ThemeContext);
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

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // change by soham
  const [formData, setFormData] = useState({
    sponsorId: "",
    firstName: "",
    lastName: "",
    email: "",
    mobile: "",
    country: "",
    password: "",
    confirmPassword: "",
    position: "",
    registrationFee: "",
    termsAccepted: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    setError(""); // Clear error on input change
  };

  const submitData = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.termsAccepted) {
      setError("Please accept the Terms and Conditions");
      return;
    }

    if ( !formData.firstName || !formData.lastName || 
        !formData.email || !formData.mobile || !formData.country || 
        !formData.password || !formData.confirmPassword) {
      setError("All fields are required");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setLoading(true);
    setError("");

    try {
      // Save email in localStorage BEFORE API call (in case of success)
      const userEmail = formData.email;
      
      const response = await signup({
        sponsorId: formData.sponsorId || "URX00001",
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: userEmail,
        mobile: formData.mobile,
        country: formData.country,
        password: formData.password,
        confirmPassword: formData.confirmPassword,
        position: formData.position,
        registrationFee: formData.registrationFee || 0,
        termsAccepted: formData.termsAccepted,
      });

      // Signup successful - Save email in localStorage
      localStorage.setItem("userEmail", userEmail);
      console.log("✅ Signup successful, email saved to localStorage:", userEmail);
      console.log("📋 Verification - localStorage.getItem('userEmail'):", localStorage.getItem("userEmail"));
      
      // Small delay to ensure localStorage is saved
      setTimeout(() => {
        // Redirect to crypto payment page
        console.log("🔄 Redirecting to /cryptopayment");
        navigate("/cryptopayment", { replace: true });
      }, 100);
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed. Please try again.");
      console.error("Signup Error:", err);
    } finally {
      setLoading(false);
    }
  }
  // end of change by soham
  const positionFeeMap = {
    director: 100,
    senior_director: 250,
    executive_director: 500,
    chief_director: 1000,
  };

  const handlePositionChange = (e) => {
    const selectedPosition = e.target.value;
    setFormData((prev) => ({
      ...prev,
      position: selectedPosition,
      registrationFee: positionFeeMap[selectedPosition] || "",
    }));
  };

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
  const fetchCountries = async () => {
    try {
      const res = await fetch(
        "https://restcountries.com/v3.1/all?fields=name"
      );

      const data = await res.json();

      const sortedCountries = data
        .map((c) => c.name.common)
        .sort((a, b) => a.localeCompare(b));

      setCountries(sortedCountries);

      console.log("✅ Countries loaded:", sortedCountries.length);
    } catch (err) {
      console.error("❌ Country fetch error:", err);
    }
  };

  fetchCountries();
}, []);



  return (
    <div className={`hero-wrap ${theme === "dark" ? "dark" : "light"}`}>
      <div className="frame-container">
        <svg
          className="frame-svg"
          viewBox="0 0 1400 760"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="gStroke" x1="0%" x2="100%">
              <stop offset="0%" stopColor="#00d6ff" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#00a6ff" stopOpacity="0.15" />
            </linearGradient>
          </defs>

          <rect
            x="6"
            y="6"
            width="1388"
            height="748"
            rx="20"
            fill="none"
            stroke="url(#gStroke)"
            strokeWidth="2"
          />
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

              <a href="/signin" className="buy-btn">
                Sign <span> In</span>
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
              <img
                src={theme === "dark" ? logoDark : logoLight}
                alt="logo mobile"
              />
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
          <div className="card-wrapper wr1">
            <div className="left-section">
              <img src={robo} alt="robot" className="robo-image" />
            </div>

            <div className="right-card-wrapper">
              <div className=" signup-right">
                <div className="heading-card-main">
                  <h2 className="card-heading_">Join US</h2>
                </div>

                <p className="card-desc ">Create Your New Aerux Account </p>
                <div className="login-card-">
                  <div className="su-wrap">
                    <div className="su-card">
                      <form className="su-form" onSubmit={submitData}>
                          {/* Sponsor */}
                          <label className="su-label lato-regular">
                            Sponsor ID
                          </label>
                          <input
                            className="su-input-full"
                            type="text"
                            name="sponsorId"
                            value={formData.sponsorId}
                            onChange={handleChange}
                          />

                          {/* First & Last name — SAME ROW */}
                          <div className="su-row">
                            <div className="su-col">
                              <label className="su-label lato-regular">
                                First Name
                              </label>
                              <div className="su-input-box">
                                <span className="su-ico">
                                  <img src={contact}></img>
                                </span>
                                <input
                                  className="su-input"
                                  type="text"
                                  name="firstName"
                                  value={formData.firstName}
                                  onChange={handleChange}
                                />
                              </div>
                            </div>

                            <div className="su-col">
                              <label className="su-label lato-regular">
                                Last Name
                              </label>
                              <div className="su-input-box">
                                <span className="su-ico">
                                  <img src={contact}></img>
                                </span>
                                <input
                                  className="su-input"
                                  type="text"
                                  name="lastName"
                                  value={formData.lastName}
                                  onChange={handleChange}
                                />
                              </div>
                            </div>
                          </div>

                          {/* Email & Mobile — SAME ROW */}
                          <div className="su-row gg">
                            <div className="su-col">
                              <label className="su-label lato-regular">
                                Your Email
                              </label>
                              <div className="su-input-box">
                                <span className="su-ico">
                                  <img src={email}></img>
                                </span>
                                <input
                                  className="su-input"
                                  type="email"
                                  name="email"
                                  value={formData.email}
                                  onChange={handleChange}
                                />
                              </div>
                            </div>

                            <div className="su-col">
                              <label className="su-label lato-regular">
                                Mobile Number
                              </label>
                              <div className="su-input-box">
                                <span className="su-ico">
                                  <img src={phone}></img>
                                </span>
                                <input
                                  className="su-input"
                                  type="tel"
                                  name="mobile"
                                  value={formData.mobile}
                                  onChange={handleChange}
                                />
                              </div>
                            </div>
                          </div>

                          {/* Country */}
                         

                          <label className="su-label lato-regular">
  Select Country
</label>

<select
  className="su-input-full lato-regular"
  name="country"
  value={formData.country}
  onChange={handleChange}
>
  <option value="">Select Country</option>

  {countries.map((country, index) => (
    <option key={index} value={country}>
      {country}
    </option>
  ))}
</select>


                          {/* Passwords — SAME ROW */}
                          <div className="su-row">
                            <div className="su-col">
                              <label className="su-label lato-regular">
                                Password
                              </label>
                              <div className="su-input-box">
                                <span className="su-ico">
                                  <img src={eye}></img>
                                </span>
                                <input
                                  className="su-input"
                                  type="password"
                                  name="password"
                                  value={formData.password}
                                  onChange={handleChange}
                                />
                              </div>
                            </div>

                            <div className="su-col">
                              <label className="su-label lato-regular">
                                Repeat Password
                              </label>
                              <div className="su-input-box">
                                <span className="su-ico">
                                  <img src={eyeopen}></img>
                                </span>
                                <input
                                  className="su-input"
                                  type="password"
                                  name="confirmPassword"
                                  value={formData.confirmPassword}
                                  onChange={handleChange}
                                />
                              </div>
                            </div>
                          </div>

                          <div className="su-row gg">
                            {/* Position */}
                            <div className="su-col">
                              <label className="su-label lato-regular">
                                Select Position
                              </label>
                              <select
                                className="su-input-full"
                                value={formData.position}
                                onChange={handlePositionChange}
                              >
                                <option value="">Select Position</option>
                                <option value="director">Director</option>
                                <option value="senior_director">Senior Director</option>
                                <option value="executive_director">Executive Director</option>
                                <option value="chief_director">Chief Director</option>
                              </select>
                            </div>

                            {/* Registration Fee */}
                            <div className="su-col">
                              <label className="su-label lato-regular">
                                Registration Fee
                              </label>
                              <div className="su-input-box">
                                <input
                                  className="su-input"
                                  type="text"
                                  value={
                                    formData.registrationFee
                                      ? `$${formData.registrationFee}`
                                      : ""
                                  }
                                  readOnly
                                />
                              </div>
                            </div>
                          </div>

                          {/* Terms */}
                          <div className="su-terms">
                            <input
                              type="checkbox"
                              name="termsAccepted"
                              checked={formData.termsAccepted}
                              onChange={handleChange}
                            />
                            <span>
                              I agree to the <b>Terms and Conditions</b> and{" "}
                              <b>Privacy Policy</b>
                            </span>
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

                          <button
                            type="submit"
                            className="su-btn"
                            disabled={loading}
                            style={{ cursor: loading ? "not-allowed" : "pointer", opacity: loading ? 0.7 : 1 }}
                          >
                            {loading ? "Signing up..." : "Continue"}
                          </button>

                          <p className="su-login">
                            Already have an account?{" "}
                            <span
                              className="auth-signup-link"
                              onClick={() => navigate("/signin")}
                              style={{ cursor: "pointer" }}
                            >
                              Login here
                            </span>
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

export default SignUp;
