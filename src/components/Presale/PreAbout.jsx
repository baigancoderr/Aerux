// import React from "react";
// import "./PreAbout.css";
// import learnVideo from "../../assets/S2.mp4";

// export default function PreAbout() {
//   return (
//     <section className="preabout-card">
//       <div className="preabout-left">
//         <h3>6-Month Cliff <br />
// Linear Vesting Over 12 Months</h3>
//         <p>
//         This strengthens ecosystem stability, investor confidence, and long-term value creation.
//         </p>
//       </div>

//       <div className="preabout-right">
//         <video src={learnVideo} autoPlay loop muted playsInline />
//       </div>
//     </section>
//   );
// }








import React from "react";
 import "./PreAbout.css";
import learnVideo from  "../../assets/tytyty.mp4";

export default function PreAbout() {
  return (
    <section className="learn-card ss">
      <div className="learn-inner">
        <div className="learn-left">
          <h3>6-Month Cliff <br />Linear Vesting Over 12 Months</h3>
          <p>
             This strengthens ecosystem stability, investor confidence, and long-term value creation.
          </p>
        </div>

        <div className="learn-right">
          <video src={learnVideo} autoPlay loop muted playsInline />
        </div>
      </div>
    </section>
  );
}

