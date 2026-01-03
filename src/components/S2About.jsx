import React from "react";
import "../css/S2About.css";
import learnVideo from "../assets/S2.mp4";

export default function LearningEcosystem() {
  return (
    <section className="learn-card">
      <div className="learn-inner">
        <div className="learn-left">
          <h3>LEARNING ECOSYSTEM</h3>
          <p>
            AERUX enables smart learning with AI-powered tools that simplify
            knowledge access. It helps users grow faster through personalized
            insights and real-time guidance.
          </p>
        </div>

        <div className="learn-right">
          <video src={learnVideo} autoPlay loop muted playsInline />
        </div>
      </div>
    </section>
  );
}
