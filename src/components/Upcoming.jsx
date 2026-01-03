        import React, { useContext } from "react";
import "../css/Upcoming.css";
import { ThemeContext } from "../Context/ThemeContext";

import up1 from "../assets/upcoming/up1.png";
import up2 from "../assets/upcoming/up2.jpg";
import up3 from "../assets/upcoming/up3.png";

const Upcoming = () => {
  const { theme } = useContext(ThemeContext);

  return (
    <section className={`upcoming-section ${theme}`}>
      <div className="upcoming-container">

        {/* Heading */}
        <h2 className="upcoming-title">
          Upcoming <span className="urx">Projects</span>
        </h2>

        {/* Cards */}
        <div className="upcoming-cards">

          <div className="up-card">
            <img src={up1} alt="Upcoming 1" />
            <h3>Exchange / Own Blockchain </h3>
            <p>
             Our Exchange Own Blockchain delivers fast transactions, strong security, 
             and scalable performance for exchange platforms. It supports low fees, seamless 
             trading, and transparent operations through advanced consensus and smart contracts.
            </p>
          </div>

          <div className="up-card">
            <img src={up2} alt="Upcoming 2" />
            <h3>Virtual / Physical Real-Estate</h3>
            <p>
             Virtual and Physical Real-Estate combines blockchain technology with real-world and digital properties. It enables secure ownership, transparent transactions, and fractional investment opportunities. Users can buy, sell, and manage assets
            </p>
          </div>

          <div className="up-card">
            <img src={up3} alt="Upcoming 3" />
            <h3>Crypto Debit Card</h3>
            <p>
              The Crypto Debit Card allows users to spend their digital assets instantly at global merchants. It enables real-time conversion, secure transactions, and worldwide acceptance. With seamless integration, fast payments, and enhanced security,
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Upcoming;
