import React, { useState, useEffect, useRef, useContext } from "react";
import "../css/Usecases.css";

/* THEME CONTEXT */
import { ThemeContext } from "../Context/ThemeContext";

/* DARK THEME VIDEO */
import bgDark from "../assets/use/backvd.mp4";

/* LIGHT THEME VIDEO */
import bgLight from "../assets/use/bg_light.mp4";

/* LEFT IMAGES */
import img1 from "../assets/use/1.png";
import img2 from "../assets/use/2.png";
import img3 from "../assets/use/left3.png";
import img4 from "../assets/use/4.png";
import img5 from "../assets/use/5.png";

/* RIGHT IMAGES */
import right1 from "../assets/use/right1.png";
import right2 from "../assets/use/right2.png";
import right3 from "../assets/use/right3.png";
import right4 from "../assets/use/right4.png";
import right5 from "../assets/use/right5.png";

const data = [
  {
    id: 1,
    title: "Subscription Payments",
    desc: "URX enables fast, low-fee payments for OTT and e-learning platforms with global access and smart contract auto-renewals.",
    leftImg: img1,
    rightImg: [right1, right2, right3, right4, right5],
    desktop: { width: 180, height: 120, top: 10, left: 0 },
    tablet: { width: 120, height: 90, top: 5, left: 0 },
  },
  {
    id: 2,
    title: "Rewards Distribution",
    desc: "URX powers transparent, automated rewards for learning progress, engagement, challenges, and creator contributions across the Aerux ecosystem.",
    leftImg: img2,
    rightImg: [right2, right3, right4, right5, right1],
    desktop: { width: 210, height: 190, top: 75, left: 110 },
    tablet: { width: 140, height: 140, top: 60, left: 90 },
  },
  {
    id: 3,
    title: "Staking Benefits",
    desc: "Stake URX to earn passive rewards, unlock premium features, gain governance rights, and support long-term ecosystem stability.",
    leftImg: img3,
    rightImg: [right3, right4, right5, right1, right2],
    desktop: { width: 180, height: 260, top: 230, left: 180 },
    tablet: { width: 120, height: 210, top: 180, left: 130 },
  },
  {
    id: 4,
    title: "Service Payments",
    desc: "Future integrations will allow URX to pay for digital goods, services, merchandise, and partner marketplace purchases.",
    leftImg: img4,
    rightImg: [right4, right5, right1, right2, right3],
    desktop: { width: 200, height: 200, top: 465, left: 135 },
    tablet: { width: 160, height: 160, top: 380, left: 80 },
  },
  {
    id: 5,
    title: "Affiliate Income",
    desc: "Users earn URX through referrals with smart contract–based transparent tracking, instant payouts, and future multi-tier models.",
    leftImg: img5,
    rightImg: [right5, right1, right2, right3, right4],
    desktop: { width: 200, height: 110, top: 620, left: 0 },
    tablet: { width: 130, height: 90, top: 500, left: 0 },
  },
];

export default function UseCases() {
  const { theme } = useContext(ThemeContext); // dark | light
  const [activeIndex, setActiveIndex] = useState(0);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  const active = data[activeIndex];
  const rightRef = useRef(null);

  /* Resize Listener */
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  /* Auto Slide Every 3s */
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % data.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  /* Smooth Transition Animation */
  useEffect(() => {
    const container = rightRef.current;
    if (!container) return;

    const items = Array.from(container.children);
    const firstRects = items.map((item) => item.getBoundingClientRect());

    requestAnimationFrame(() => {
      const lastRects = items.map((item) => item.getBoundingClientRect());

      items.forEach((item, i) => {
        const dx = firstRects[i].left - lastRects[i].left;
        const dy = firstRects[i].top - lastRects[i].top;

        item.style.transform = `translate(${dx}px, ${dy}px)`;

        requestAnimationFrame(() => {
          item.style.transition =
            "transform 1.5s cubic-bezier(0.25, 0.1, 0.25, 1)";
          item.style.transform = "";
        });

        item.addEventListener(
          "transitionend",
          () => {
            item.style.transition = "";
          },
          { once: true }
        );
      });
    });
  }, [activeIndex]);

  return (
    <div id="usecase" className={`usecases-container ${theme}`}>
      
      {/* BACKGROUND VIDEO BASED ON THEME */}
      <video
        key={theme}     
        className="bg-video"
        autoPlay
        loop
        muted
        playsInline
      >
        <source
          src={theme === "dark" ? bgDark : bgLight}
          type="video/mp4"
        />
      </video>

      <div className="usecases-heading">
        USE CASES OF <span>AERUX</span>
      </div>

      <div className="content-wrapper">
        
        {/* LEFT ARC */}
        <div className="left-arc">
          {data.map((item, i) => {
            const styleProps =
              windowWidth <= 1290 ? item.tablet : item.desktop;

            return (
              <img
                key={item.id}
                src={item.leftImg}
                className={`arc-img ${activeIndex === i ? "active-img" : ""}`}
                onClick={() => setActiveIndex(i)}
                style={{
                  width: styleProps.width,
                  height: styleProps.height,
                  top: styleProps.top,
                  left: styleProps.left,
                }}
              />
            );
          })}
        </div>

        {/* CENTER CARD */}
        <div className="center-card">
          <h2>
            <span className="first-word">{active.title.split(" ")[0]}</span>{" "}
            <span className="gradient-text">
              {active.title.split(" ").slice(1).join(" ")}
            </span>
          </h2>

          <p>{active.desc}</p>
        </div>

        {/* RIGHT PREVIEW GROUP */}
        <div className="right-preview" ref={rightRef}>
          {active.rightImg.map((img, i) => (
            <img key={i} src={img} className="preview-img" />
          ))}
        </div>
      </div>
    </div>
  );
}






// import React, { useState, useEffect, useRef } from "react";
// import "../css/Usecases.css";
// import { ThemeContext } from "../Context/ThemeContext";


// import bgVideo from "../assets/use/backvd.mp4";

// import img1 from "../assets/use/1.png";
// import img2 from "../assets/use/2.png";
// import img3 from "../assets/use/left3.png";
// import img4 from "../assets/use/4.png";
// import img5 from "../assets/use/5.png";

// import right1 from "../assets/use/right1.png";
// import right2 from "../assets/use/right2.png";
// import right3 from "../assets/use/right3.png";
// import right4 from "../assets/use/right4.png";
// import right5 from "../assets/use/right5.png";

// const data = [
//   {
//     id: 1,
//     title: "OTT Subscription",
//     desc: "Use URX to access premium movies, web series, and exclusive digital content across the Aerux OTT platform.",
//     leftImg: img1,
//     rightImg: [right1, right2, right3, right4, right5],
//     desktop: { width: 180, height: 120, top: 10, left: 0 },
//     tablet:  { width: 120, height: 90, top: 5, left: 0 },
//   },
//   {
//     id: 2,
//     title: "Gaming Access",
//     desc: "Use URX to access premium movies, web series, and exclusive digital content across the Aerux OTT platform.",
//     leftImg: img2,
//     rightImg: [right2, right3, right4, right5, right1],
//     desktop: { width: 210, height: 190, top: 75, left: 110 },
//     tablet:  { width: 140, height: 140, top: 60, left: 90 },
//   },
//   {
//     id: 3,
//     title: "Digital Payments",
//     desc: "Use URX to access premium movies, web series, and exclusive digital content across the Aerux OTT platform.",
//     leftImg: img3,
//     rightImg: [right3, right4, right5, right1, right2],
//     desktop: { width: 180, height: 260, top: 230, left: 180 },
//     tablet:  { width: 120, height: 210, top: 180, left: 130 },
//   },
//   {
//     id: 4,
//     title: "Entertainment Hub",
//     desc: "Use URX to access premium movies, web series, and exclusive digital content across the Aerux OTT platform.",
//     leftImg: img4,
//     rightImg: [right4, right5, right1, right2, right3],
//     desktop: { width: 200, height: 200, top: 465, left: 135 },
//     tablet:  { width: 160, height: 160, top: 380, left: 80 },
//   },
//   {
//     id: 5,
//     title: "Tech Integration",
//     desc: "Use URX to access premium movies, web series, and exclusive digital content across the Aerux OTT platform.",
//     leftImg: img5,
//     rightImg: [right5, right1, right2, right3, right4],
//     desktop: { width: 200, height: 110, top: 620, left: 0 },
//     tablet:  { width: 130, height: 90, top: 500, left: 0 },
//   },
// ];

// export default function UseCases() {
//   const [activeIndex, setActiveIndex] = useState(0);
//   const [windowWidth, setWindowWidth] = useState(window.innerWidth);
//   const active = data[activeIndex];
//   const rightRef = useRef(null);

 
//   useEffect(() => {
//     const handleResize = () => setWindowWidth(window.innerWidth);
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   // Auto change active index every 3s
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setActiveIndex((prev) => (prev + 1) % data.length);
//     }, 3000);
//     return () => clearInterval(interval);
//   }, []);

  
//   useEffect(() => {
//     const container = rightRef.current;
//     if (!container) return;
//     const items = Array.from(container.children);
//     const firstRects = items.map((item) => item.getBoundingClientRect());
//     requestAnimationFrame(() => {
//       const lastRects = items.map((item) => item.getBoundingClientRect());
//       items.forEach((item, i) => {
//         const dx = firstRects[i].left - lastRects[i].left;
//         const dy = firstRects[i].top - lastRects[i].top;

//         // item.style.transform = translate(${dx}px, ${dy}px);
//         item.style.transform = `translate(${dx}px, ${dy}px)`;

//         requestAnimationFrame(() => {
//           item.style.transition =
//             "transform 3s cubic-bezier(0.25, 0.1, 0.25, 1)";
//           item.style.transform = "";
//         });
//         item.addEventListener(
//           "transitionend",
//           () => {
//             item.style.transition = "";
//           },
//           { once: true }
//         );
//       });
//     });
//   }, [activeIndex]);

//   return (
//     <div className="usecases-container">
//       <video className="bg-video" autoPlay loop muted>
//         <source src={bgVideo} type="video/mp4" />
//       </video>
//         <div className="usecases-heading">USE CASES OF <span>AERUX</span></div>
//       <div className="content-wrapper">
//         {/* LEFT ARC */}
//         <div className="left-arc">
//           {data.map((item, i) => {
//             const styleProps =
//               windowWidth <= 1290 ? item.tablet : item.desktop;
//             return (
//               <img
//                 key={item.id}
//                 src={item.leftImg}
//                 className={`arc-img ${activeIndex === i ? "active-img" : ""}`}
//                 onClick={() => setActiveIndex(i)}
//                 style={{
//                   width: styleProps.width,
//                   height: styleProps.height,
//                   top: styleProps.top,
//                   left: styleProps.left,
//                 }}

//                 // style={{
//                 //   width: ${styleProps.width}px,
//                 //   height: ${styleProps.height}px,
//                 //   top: ${styleProps.top}px,
//                 //   left: ${styleProps.left}px,
//                 // }}
//               />
//             );
//           })}
//         </div>

//         {/* CENTER CARD */}
//         <div className="center-card">
//           {/* <h2>{active.title}</h2> */}
//           <h2>
//   <span className="first-word">
//     {active.title.split(" ")[0]}
//   </span>{" "}
//   <span className="gradient-text">
//     {active.title.split(" ").slice(1).join(" ")}
//   </span>
// </h2>

//           <p className="science-gothic">{active.desc}</p>
//         </div>

//         {/* RIGHT SIDE GROUP */}
//         <div className="right-preview" ref={rightRef}>
//           {active.rightImg.map((img, i) => (
//             <img key={i} src={img} className="preview-img" />
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }