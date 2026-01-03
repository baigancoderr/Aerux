import React, { useContext } from "react";
import "../css/About.css";

import { ThemeContext } from "../Context/ThemeContext";

/* THEME-WISE IMAGES */
import aboutDark from "../assets/about/about.png";
import aboutLight from "../assets/about/about1.png";

export default function AboutURX() {
  const { theme } = useContext(ThemeContext);

  return (
    <section id="about" className={`about-section ${theme}`}>
      <div className="about-container">

        {/* LEFT IMAGE */}
        <div className="about-left">
          <div className="glowBall"></div>

          <img
            src={theme === "dark" ? aboutDark : aboutLight}
            alt="URX hologram"
            className="about-img"
          />
        </div>

        {/* CENTER DIVIDER */}
        <div className="ab-divider"></div>

        {/* RIGHT CONTENT */}
        <div className="about-right">
          <h2 className="about-title">
            ABOUT <span className="urx">URX</span>
          </h2>

          <p className="about-desc">
            Aerux is a next-generation Web3 platform that unifies entertainment,
            education, and earning into one decentralized ecosystem. Built on
            blockchain and powered entirely by smart contracts, Aerux empowers
            users to watch, learn, and earn crypto rewards with total transparency
            and zero central control.
            <br />
            Designed for global accessibility, Aerux delivers premium OTT
            streaming, NFT-certified learning experiences, creator-driven
            monetization, and a reward-based affiliate economy — all integrated
            seamlessly through the URX utility token.
          </p>
        </div>

      </div>
    </section>
  );
}





// import React, { useContext } from "react";
// import "../css/About.css";

// import { ThemeContext } from "../Context/ThemeContext";

// /* THEME-WISE IMAGES */
// import aboutDark from "../assets/about/about.png";
// import aboutLight from "../assets/about/about1.png";

// export default function AboutURX() {
//   const { theme } = useContext(ThemeContext);

//   return (
//     <section className={`about-section ${theme}`}>
//       <div className="about-container">
        
//         {/* LEFT IMAGE */}
//         <div className="about-left">
//           <div className="glowBall"></div>

//           <img
//             src={theme === "dark" ? aboutDark : aboutLight}
//             alt="URX hologram"
//             className="about-img"
//           />
//         </div>

//         {/* DIVIDER */}
//         <div className="ab-divider"></div>

//         {/* RIGHT CONTENT */}
//         <div className="about-right">
//           <h2 className="about-title">
//             ABOUT <span className="urx">URX</span>
//           </h2>

//           <p className="about-desc">
//             Aerux is a next-generation Web3 platform that unifies entertainment,
//             education, and earning into one decentralized ecosystem. Built on
//             blockchain and powered entirely by smart contracts, Aerux empowers
//             users to watch, learn, and earn crypto rewards with total transparency
//             and zero central control.
//             <br />
//             Designed for global accessibility, Aerux delivers premium OTT
//             streaming, NFT-certified learning experiences, creator-driven
//             monetization, and a reward-based affiliate economy, all integrated
//             seamlessly through the URX utility token. Every interaction—whether
//             viewing content, completing courses, or sharing with friends—creates
//             real value through automated, trustless crypto rewards.
//           </p>
//         </div>

//       </div>
//     </section>
//   );
// }

