import { useState, useContext } from "react";
import { ThemeContext } from "../Context/ThemeContext";
import Footer from "./Footer";
import "../css/ContactUs.css";
import { FaTelegramPlane, FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { sendContactMessage } from "../Api/authApi";

import logoDark from "../assets/HeroHeader/logo_dark.png";
import logoLight from "../assets/HeroHeader/logo_light.png";

const NAV_LINKS = [
  { label: "HOME",       href: "/"            },
  { label: "ABOUT",      href: "/#about"      },
  { label: "USECASE",    href: "/#usecase"    },
  { label: "TOKENOMICS", href: "/#tokenomics" },
  { label: "ROADMAP",    href: "/#roadmap"    },
  { label: "PRESALE",    href: "/presale"     },
];

const SOCIALS = [
  { icon: <FaXTwitter />,      label: "Twitter",   href: "https://x.com/AeruxToken" },
  { icon: <FaTelegramPlane />, label: "Telegram",  href: "https://t.me/AeruxOfficial" },
  { icon: <FaInstagram />,     label: "Instagram", href: "https://www.instagram.com/aerux_token/" },
  { icon: <FaYoutube />,       label: "YouTube",   href: "https://www.youtube.com/@AeruxURX" },
  {
    icon: <FaFacebookF />,
    label: "Facebook",
    href: "https://www.facebook.com/people/Aerux/61585918590430/?rdid=xPAMb779qlreX2F4&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1HV5fzyBDx%2F",
  },
];

export default function ContactUs() {
  const { theme } = useContext(ThemeContext);
  const isDark = theme === "dark";

  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);
    setLoading(true);

    try {
      const response = await sendContactMessage(form);
      setStatus({ type: "success", message: response.data?.message || "Message sent successfully" });
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        error?.message ||
        "Unable to send message. Please try again.";
      setStatus({ type: "error", message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`contact-page ${isDark ? "dark" : "light"}`}>

      {/* ── NAVBAR ── */}
      <header className="cn-navbar">
        <div className="cn-nav-inner">

          {/* Logo */}
          <a href="/" className="cn-logo">
            <img src={isDark ? logoDark : logoLight} alt="Aerux" />
          </a>

          {/* Desktop links */}
          <nav className="cn-nav-links">
            {NAV_LINKS.map((l) => (
              <a key={l.label} href={l.href} className="cn-nav-item">
                {l.label}
              </a>
            ))}
          </nav>

          {/* Buy URX — clip-path button */}
          <a href="/presale" className="cn-buy-btn">
            Buy <span>URX</span>
          </a>

          {/* Hamburger */}
          <button
            className="cn-hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✖" : "☰"}
          </button>
        </div>

        {/* Mobile dropdown */}
        {menuOpen && (
          <nav className="cn-mobile-menu">
            {NAV_LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="cn-mobile-item"
                onClick={() => setMenuOpen(false)}
              >
                {l.label}
              </a>
            ))}
            <a href="/presale" className="cn-buy-btn cn-mobile-buy" onClick={() => setMenuOpen(false)}>
              Buy <span>URX</span>
            </a>
          </nav>
        )}
      </header>

      {/* ── HERO BANNER ── */}
      <section className="contact-hero">
        <div className="contact-hero-inner">
          <p className="contact-hero-tag">GET IN TOUCH</p>
          <h1 className="contact-hero-title">
            CONTACT <span>US</span>
          </h1>
          <p className="contact-hero-sub">
            Have questions about Aerux or URX? We're here to help.
          </p>
        </div>
      </section>

      {/* ── MAIN CONTENT ── */}
      <section className="contact-main">

        {/* LEFT — INFO */}
        <div className="contact-info">
          <h2 className="contact-info-title">Let's Talk</h2>
          <p className="contact-info-desc">
            Reach out to the Aerux team for partnership inquiries, technical
            support, or general questions about the ecosystem.
          </p>

          <div className="contact-cards">
            <div className="contact-card">
              <span className="contact-card-icon">✉</span>
              <div>
                <p className="contact-card-label">Email</p>
                <a href="mailto:support@aerux.io" className="contact-card-value">
                 info@aeruxx.com
                </a>
              </div>
            </div>

            <div className="contact-card">
              <span className="contact-card-icon">📄</span>
              <div>
                <p className="contact-card-label">Whitepaper</p>
                <a
                  href="https://aerux.gitbook.io/aerux-docs"
                  target="_blank"
                  rel="noreferrer"
                  className="contact-card-value"
                >
                  aerux.gitbook.io/aerux-docs
                </a>
              </div>
            </div>
          </div>

          {/* Socials */}
          <div className="contact-socials">
            <p className="contact-socials-label">Follow Us</p>
            <div className="contact-socials-row">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-social-btn"
                  aria-label={s.label}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT — FORM */}
        <div className="contact-form-wrap">
          <form className="contact-form" onSubmit={handleSubmit}>
            {status && (
              <div className={`contact-status ${status.type}`}>
                {status.message}
              </div>
            )}

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  id="name" name="name" type="text"
                  placeholder="Your name"
                  value={form.name} onChange={handleChange} required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  id="email" name="email" type="email"
                  placeholder="your@email.com"
                  value={form.email} onChange={handleChange} required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                id="subject" name="subject" type="text"
                placeholder="How can we help?"
                value={form.subject} onChange={handleChange} required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message" name="message" rows={6}
                placeholder="Write your message here..."
                value={form.message} onChange={handleChange} required
              />
            </div>

            <button type="submit" className="contact-btn" disabled={loading}>
              {loading ? "Sending..." : "Send Message"} <span>→</span>
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
}
