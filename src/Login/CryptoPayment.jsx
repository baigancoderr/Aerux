import React, { useState, useEffect, useContext } from "react";
import "./style/PassChange.css";
import "./style/CryptoPayment.css";
import { ThemeContext } from "../Context/ThemeContext";
import { FaRegCopy } from "react-icons/fa"; // icon
import logoDark from "../../src/assets/HeroHeader/logo_dark.png";
import logoLight from "../../src/assets/HeroHeader/logo_light.png";

import bgVideoDark from "../../src/assets/HeroHeader/bg_dark.mp4";
import bgVideoLight from "../../src/assets/HeroHeader/presale.mp4";

import underlineDark from "../../src/assets/HeroHeader/underline_dark.png";
import underlineLight from "../../src/assets/HeroHeader/underline_light.png";

import robo from "../../src/assets/Login/robo.png";
import scanner from "../assets/login/scanner.png";

import qr from "../assets/login/qr.png"; // QR image
import bnb from "../assets/login/bnb.png"; // BNB icon
import bsc from "../assets/login//bsc.png";

// import email from "../../src/assets/Login/mail.png";
// import eye from "../../src/assets/Login/eye.png";

import { useNavigate } from "react-router-dom";
import { updatePaymentType } from "../Api/authApi";

const amount = "0.45360925";

const CryptoPayment = () => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showHeader, setShowHeader] = useState(true);
  const [lastScroll, setLastScroll] = useState(0);
  const [activeMenu, setActiveMenu] = useState("HOME");
  const { theme, setTheme } = useContext(ThemeContext);

  const [email, setEmail] = useState("");
  const [paymentStatus, setPaymentStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  
  // Modal state
  const [showModal, setShowModal] = useState(false);
  const [newUserId, setNewUserId] = useState("");
  const [newSponsorId, setNewSponsorId] = useState("");
  const [copiedField, setCopiedField] = useState("");

  const copyAmount = () => {
    navigator.clipboard.writeText(amount);
    alert("Amount copied!");
  };

  const walletAddress = "0x97a3e62116d87565770da2c66da31dd769a8eaf9";

  const copyText = (text) => {
    navigator.clipboard.writeText(text);
    alert("Copied!");
  };

  useEffect(() => {
    setTheme("dark");
  }, [setTheme]);

  // Read email from localStorage on component mount and on focus
  useEffect(() => {
    const loadEmail = () => {
      const storedEmail = localStorage.getItem("userEmail");
      if (storedEmail) {
        setEmail(storedEmail);
      } else {
        const urlParams = new URLSearchParams(window.location.search);
        const emailParam = urlParams.get("email");
        if (emailParam) {
          setEmail(emailParam);
          localStorage.setItem("userEmail", emailParam);
        }
      }
    };

    loadEmail();

    // Also check when window gains focus (in case localStorage was updated)
    const handleFocus = () => {
      loadEmail();
    };
    window.addEventListener("focus", handleFocus);

    return () => {
      window.removeEventListener("focus", handleFocus);
    };
  }, []);

  // Handle payment status update
  const handlePaymentStatusUpdate = async () => {
    // Get email from localStorage if not in state
    const currentEmail = email || localStorage.getItem("userEmail");

    if (!currentEmail) {
      setError("Email not found. Please sign up again.");
      return;
    }

    if (!paymentStatus.trim()) {
      setError("Please enter payment status");
      return;
    }

    setLoading(true);
    setError("");
    setMessage("");

    try {
      const response = await updatePaymentType({
        email: currentEmail,
        paymentType: paymentStatus.trim(),
      });

      setMessage(
        response.data.message || "Payment status updated successfully!"
      );

      // Get user_id and sponsor_id from localStorage and show modal
      const storedUserId = localStorage.getItem("newUserId");
      const storedSponsorId = localStorage.getItem("newSponsorId");
      
      setNewUserId(storedUserId || "N/A");
      setNewSponsorId(storedSponsorId || "N/A");
      setShowModal(true);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to update payment status. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // Handle modal close - redirect to login and clear registration data
  const handleModalClose = () => {
    // Clear registration related data from localStorage
    localStorage.removeItem("userEmail");
    localStorage.removeItem("newUserId");
    localStorage.removeItem("newSponsorId");
    
    setShowModal(false);
    navigate("/signin", { replace: true });
  };

  // Copy to clipboard with feedback
  const copyToClipboard = (text, field) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(""), 2000);
  };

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
                Sign<span> In</span>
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
          <div className="card-wrapper paym">
            <div className="left-section">
              <img src={robo} alt="robot" className="robo-image" />
            </div>

            <div className="right-card-wrapper">
              <div className="right-card_ Crpto_right_card">
                <div className="heading-card-main">
                  <div className="aerux-payment-wrapper">
                    {/* Header */}
                    <div className="aerux-header-box">
                      <img
                        src={logoDark}
                        alt="Aerux Logo"
                        className="aerux-logo-img"
                      />
                    
                    
                    </div>

                    {/* Payment Box */}
                    <div className="aerux-payment-top">
                      <h3 className="aerux-pay-title">Pay for your order</h3>
                      {/* <span className="aerux-timer">⏱ 1:05</span> */}
                    </div>

                    {/* <div className="aerux-payment-box">
     <div className="aerux-qr-wrapper">
      <img src={scanner} alt="QR Code" className="aerux-qr-img" />
    </div>
  </div> */}
                    <div className="pay-card">
                      {/* Left Image */}
                      <div className="pay-left">
                        <img src={qr} alt="QR Code" />
                      </div>

                      {/* Right Content */}
                      <div className="pay-right">
                        <div className="pay-block">
                          {/* Heading + Copy Icon */}
                          <div className="pay-heading">
                            <h4>Please pay the registration fee in usdt</h4>
                            {/* <FaRegCopy
                              className="copy-icon"
                              onClick={copyAmount}
                            /> */}
                          </div>

                          {/* Amount Row */}
                          {/* <div className="pay-row">
                            <img src={bsc} alt="BNB" />
                            <span>{amount}</span>
                          </div> */}
                        </div>

                        <div className="pay-block">
                          <h4>Network</h4>
                          <div className="pay-row">
                            <img src={bnb} alt="BSC" />
                            <span>Binance Smart Chain</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="aerux-address-box center">
                      <label>Address</label>

                      <div className="aerux-address-field lato-regular">
                        <input value={walletAddress} readOnly />

                        <FaRegCopy
                          className="aerux-copy-icon lato-regular"
                          onClick={() => copyText(walletAddress)}
                        />
                      </div>
                    </div>

                    {/* Payment Status Input */}
                    <div
                      className="aerux-address-box center"
                      style={{ marginTop: "20px" }}
                    >
                      <label>Payment Status</label>

                      {/* Show email info */}
                      {!email && !localStorage.getItem("userEmail") && (
                        <div
                          style={{
                            color: "#ff8800",
                            marginBottom: "10px",
                            fontSize: "12px",
                            textAlign: "center",
                            padding: "8px",
                            backgroundColor: "#fff3cd",
                            borderRadius: "4px",
                          }}
                        >
                          ⚠️ Email not found. Please sign up first.
                        </div>
                      )}

                      <div className="aerux-address-field lato-regular">
                        <input
                          type="text"
                          value={paymentStatus}
                          onChange={(e) => {
                            setPaymentStatus(e.target.value);
                            setError("");
                            setMessage("");
                          }}
                          placeholder="Enter payment status (e.g., Pending, Completed, Failed)"
                          disabled={loading}
                          style={{
                            cursor: loading ? "not-allowed" : "text",
                            opacity: loading ? 0.7 : 1,
                          }}
                        />
                      </div>

                      {error && (
                        <div
                          style={{
                            color: "#ff4444",
                            marginTop: "10px",
                            fontSize: "14px",
                            textAlign: "center",
                          }}
                        >
                          {error}
                        </div>
                      )}

                      {message && (
                        <div
                          style={{
                            color: "#00ff88",
                            marginTop: "10px",
                            fontSize: "14px",
                            textAlign: "center",
                          }}
                        >
                          {message}
                        </div>
                      )}

                      <button
                        onClick={handlePaymentStatusUpdate}
                        disabled={loading || !paymentStatus.trim()}
                        style={{
                          marginTop: "15px",
                          padding: "10px 20px",
                          backgroundColor:
                            loading || !paymentStatus.trim()
                              ? "#666"
                              : "#00d6ff",
                          color: "#fff",
                          border: "none",
                          borderRadius: "5px",
                          cursor:
                            loading || !paymentStatus.trim()
                              ? "not-allowed"
                              : "pointer",
                          fontSize: "14px",
                          fontWeight: "bold",
                          width: "100%",
                          opacity: loading || !paymentStatus.trim() ? 0.7 : 1,
                        }}
                      >
                        {loading ? "Updating..." : "Update Payment Status"}
                      </button>

                      {email || localStorage.getItem("userEmail") ? (
                        <p
                          style={{
                            marginTop: "10px",
                            fontSize: "12px",
                            color: "#888",
                            textAlign: "center",
                          }}
                        >
                          Updating for:{" "}
                          {email || localStorage.getItem("userEmail")}
                        </p>
                      ) : (
                        <p
                          style={{
                            marginTop: "10px",
                            fontSize: "12px",
                            color: "#ff4444",
                            textAlign: "center",
                          }}
                        >
                          ⚠️ Email not found in localStorage. Please sign up
                          again.
                        </p>
                      )}
                    </div>

                    {/* Footer */}
                    <div className="aerux-footer-text center">
                      Powered by{" "}
                      <span className="aerux-footer-logo">
                        <img src={logoDark} alt="Aerux" />
                      </span>
                      <p className="lasttt">
                        The payment is processed by Aerux
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="vertical-brand">A E R U X</div>
      </div>

      {/* Success Modal - Responsive */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            {/* Modal Header */}
            <div className="modal-header">
              <div className="modal-success-icon">
                <span>✓</span>
              </div>
              <h2 className="modal-title">Registration Successful!</h2>
              <p className="modal-subtitle">Your account has been created successfully</p>
            </div>

            {/* User ID Field */}
            <div className="modal-field-block">
              <label className="modal-field-label">Your User ID</label>
              <div className="modal-field-row">
                <span className="modal-field-value">{newUserId}</span>
                <button
                  type="button"
                  onClick={() => copyToClipboard(newUserId, "userId")}
                  className={`modal-copy-btn ${copiedField === "userId" ? "copied" : ""}`}
                >
                  <FaRegCopy />
                  {copiedField === "userId" ? "Copied!" : "Copy"}
                </button>
              </div>
            </div>

            {/* Sponsor ID Field */}
            <div className="modal-field-block">
              <label className="modal-field-label">Sponsor ID</label>
              <div className="modal-field-row">
                <span className="modal-field-value sponsor">{newSponsorId}</span>
                <button
                  type="button"
                  onClick={() => copyToClipboard(newSponsorId, "sponsorId")}
                  className={`modal-copy-btn ${copiedField === "sponsorId" ? "copied" : ""}`}
                >
                  <FaRegCopy />
                  {copiedField === "sponsorId" ? "Copied!" : "Copy"}
                </button>
              </div>
            </div>

            {/* Important Note */}
            <div className="modal-warning-box">
              <p className="modal-warning-text">⚠️ Please save your User ID.</p>
            </div>

            {/* OK Button */}
            <button type="button" onClick={handleModalClose} className="modal-ok-btn">
              OK, Go to Login
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CryptoPayment;
