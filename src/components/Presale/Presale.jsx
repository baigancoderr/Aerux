import React, { useState, useEffect, useContext } from "react";
import "../../css/HeroHeader.css";
import "./Presale.css";
import { ThemeContext } from "../../Context/ThemeContext";

import { FaTelegramPlane, FaFacebookF } from "react-icons/fa";

import logoDark from "../../assets/HeroHeader/logo_dark.png";
import logoLight from "../../assets/HeroHeader/logo_light.png";

import robotDark from "../../assets/HeroHeader/heroimg.png";
import robotLight from "../../assets/HeroHeader/heroimg.png";

import bgVideoDark from "../../assets/HeroHeader/presale.mp4";
import bgVideoLight from "../../assets/HeroHeader/presale.mp4";

import twitterLight from "../../assets/HeroHeader/social/twitter_light.png";
import YTLight from "../../assets/HeroHeader/social/yt.png";
import instaLight from "../../assets/HeroHeader/social/instagram_light.png";

import twitterIcon from "../../assets/HeroHeader/social/twitter light.png";
import YTIcon from "../../assets/HeroHeader/social/yt.png";
import instaIcon from "../../assets/HeroHeader/social/instalight.png";

import underlineDark from "../../assets/HeroHeader/underline_dark.png";
import underlineLight from "../../assets/HeroHeader/underline_light.png";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { useAppKitAccount } from "@reown/appkit/react";
import { Contract, ethers } from "ethers";
import { PRESALE_ADDRESS } from "./utils/constants";
import { PRESALE_ABI } from "./utils/presaleABI";

const publicProvider = new ethers.JsonRpcProvider(
  "https://bsc-dataseed.binance.org/",
);

const Presale = () => {
  // const { theme } = useContext(ThemeContext);

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showHeader, setShowHeader] = useState(true);
  const [lastScroll, setLastScroll] = useState(0);
  const [activeMenu, setActiveMenu] = useState("HOME");
  const { theme, toggleTheme } = useContext(ThemeContext);

  const { address } = useAppKitAccount();
  const [totalSold, setTotalSold] = useState("0");
  const [totalRaised, setTotalRaised] = useState("0");
  const [progressPercent, setProgressPercent] = useState(0);
  const [price, setPrice] = useState(0);
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  // Fetch teaser data
  const fetchPresaleInfo = async () => {
    try {
      const presaleContract = new Contract(
        PRESALE_ADDRESS,
        PRESALE_ABI,
        publicProvider,
      );
      const [sold, raised, tokenPrice] = await Promise.all([
        presaleContract.totalTokensSold(),
        presaleContract.totalUSDTCollected(),
        presaleContract.tokensPerUSDT(),
      ]);

      const soldInTokens = Number(sold) / 1e18;
      const raisedInUSDT = Number(raised) / 1e18;
      const currentPrice =
        Number(tokenPrice) / 10**18 ? 1 / (Number(tokenPrice) / 10**18) : 0;

      setTotalSold(soldInTokens.toFixed(2));
      setTotalRaised(raisedInUSDT.toFixed(2));
      setProgressPercent(Math.min((raisedInUSDT / 100000) * 100, 100));
      setPrice(currentPrice);
    } catch (error) {
      console.error("Error fetching presale info:", error);
    }
  };

  // Countdown (ends on 20 April 2026)
  const calculateTimeLeft = () => {
    const endDate = new Date("2026-04-20T09:00:00+05:30").getTime();
    const now = new Date().getTime();
    const diff = endDate - now;

    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };

    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / 1000 / 60) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    };
  };

  useEffect(() => {
    fetchPresaleInfo();
    const timer = setInterval(() => setTimeLeft(calculateTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, []);

  const { setTheme } = useContext(ThemeContext);
  useEffect(() => {
    setTheme("dark");
  }, []);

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
        const hours = Math.floor(
          (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
        );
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
    <>
      <ToastContainer position="top-right" autoClose={5000} />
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

          <header
            className={`site-header ${showHeader ? "visible" : "hidden"}`}
          >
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
                      <img
                        src={underlineSVG}
                        className="underline-svg"
                        alt=""
                      />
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

          <div className="presale-wrapper">
            <div className=" pre-leftt">
              <h2 className="pre-heading">
                EXCLUSIVE EARLY ACCESS FOR
                <span className="highlight"> VISIONARY INVESTORS</span>
              </h2>

              <p className="left-desc">
                The Pre-Seed Round is the earliest and most impactful investment
                opportunity within the AERUX ecosystem. Designed for strategic
                partners and early supporters, this round unlocks maximum
                long-term value at the lowest entry price.
              </p>

              <a
                href="https://aerux.gitbook.io/aerux-docs"
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="fancy-btn2">
                  <span className="fancy-btn3-inner">Whitepaper</span>
                </div>
              </a>
            </div>

            <div className="right-card-wrapper">
              <div className="right-card">
                <h2 className="card-heading">
                  PRESALE NOW <span className="blue">LIVE</span>
                </h2>

                <div className="timer-container">
                  <div className="timer-border-wrapper">
                    <div className="timer-wrapper">
                      <div className="timer-box">
                        <div className="time">
                          <span>{timeLeft.days}</span>
                        </div>
                        <div className="timer-colon">:</div>
                        <div className="time">
                          <span>{timeLeft.hours}</span>
                        </div>
                        <div className="timer-colon">:</div>
                        <div className="time">
                          <span>{timeLeft.minutes}</span>
                        </div>
                        <div className="timer-colon">:</div>
                        <div className="time">
                          <span>{timeLeft.seconds}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="timer-labels">
                    <p>Days</p>
                    <p>Hours</p>
                    <p>Minutes</p>
                    <p>Sec</p>
                  </div>
                </div>

                <p className="card-desc">
                  Last chance to buy before we go full{" "}
                  <span className="blue">AERUX</span> mode.
                </p>

                <div className="progress-wrapper">
                <div className="progress">
                  <div className="progress-fill" style={{ width: `${progressPercent}%` }}></div>
                </div>
                <span className="progress-text">{progressPercent.toFixed(0)}%</span>
              </div>

              <div className="raised-info ">
                <p  className="raised-amount"><strong>${totalRaised}</strong> / $100,000 • <strong>{totalSold}</strong> URX sold</p>
              </div>

                <div className="price-row">
                  <div className="price-box">
                    <p>Current Price</p>
                    <div className="price-btn-border-wrapper">
                      <div className="price-btn-wrapper">
                        <button className="price-btn">$ {price.toFixed(2)}</button>
                      </div>
                    </div>
                  </div>

                  <div className="price-box">
                    <p>Next Price</p>
                    <div className="price-btn-border-wrapper">
                      <div className="price-btn-wrapper">
                        <button className="price-btn">$ 2</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="vertical-brand">A E R U X</div>

          <div
            className="floating-set"
            role="navigation"
            aria-label="social links"
          >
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
              <img
                src={theme === "dark" ? twitterIcon : twitterLight}
                alt="twitter"
              />
            </a>

            <a
              href="https://www.youtube.com/@AeruxURX"
              target="_blank"
              rel="noreferrer"
              className="icon-btn"
              aria-label="Discord"
            >
              <img src={theme === "dark" ? YTIcon : YTLight} alt="discord" />
            </a>

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="icon-btn"
              aria-label="Instagram"
            >
              <img
                src={theme === "dark" ? instaIcon : instaLight}
                alt="instagram"
              />
            </a>

            <a
              href="https://www.facebook.com/people/Aerux-Token/pfbid024K2UmVYCi8RS6Rt4HUVtrNGkz7bjA3LVaWuiUhkGESzvfFwFPznpHUAaYC4yicAhl/?sk=about"
              target="_blank"
              rel="noreferrer"
              className="icon-btn"
              aria-label="Facebook"
            >
              <FaFacebookF className="social-icon" />
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Presale;
