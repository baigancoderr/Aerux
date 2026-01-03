import React from "react";
import "./BuyCard.css";

import usdtIcon from "../../assets/presale/usdt.png";
import aeruxIcon from "../../assets/presale/aerux.png";
import tokenIcon from "../../assets/presale/usdt.png";
import rightImg from "../../assets/presale/abcd.png";
import "../../components/btn/FancyButton.css"


import "../../components/btn/FancyButton2.css"


export default function BuyCard() {
  return (
    <>
      <h2 className="buy-top-heading">
        Ready to Be an Early-Stage <span>Investor</span>
      </h2>

      <p className="buy-top-desc">
        Secure your position in the AERUX ecosystem before global listings.
      </p>

      <div className="buy-main">
        <div className="buy-card-wrapper">
          <div className="buy-card">
            <h2 className="buy-heading">You Can Buy With</h2>

            <div className="token-select">
              <img src={usdtIcon} alt="" />
              <span>USDT</span>
            </div>

            {/* INPUT 1 WRAPPER */}
            <label className="input-label">
              Amount You Pay <span>(Balance = 0.00 USDT)</span>
            </label>

            <div className="input-wrapper">
              <div className="input-box">
                <div className="left-area">
                  <img src={tokenIcon} className="input-icon" alt="" />
                </div>
                <div className="divider"></div>
                <input type="text" placeholder="Enter USDT Amount" />
              </div>
            </div>

            {/* INPUT 2 WRAPPER */}
            <label className="input-label">
              Amount You Get <span>(Balance = 0.00 Aerux)</span>
            </label>

            <div className="input-wrapper">
              <div className="input-box">
                <div className="left-area">
                  <img src={aeruxIcon} className="input-icon" alt="" />
                </div>
                <div className="divider"></div>
                <input type="text" placeholder="Enter Aerux Amount" />
              </div>
            </div>

            
              {/* <div className="btn-wrap btn-wrap-1">
                <button className="border-btn btn-1">CONNECT WALLET</button>
              </div> */}


<div className="button-row">
                {/* <button className="fancy-btn">CONNECT WALLET</button> */}
                 {/* <button className="fancy-btn2 bt2">BUY NOW</button> */}
                             <div className="fancy-btn1">
  <span className="fancy-btn1-inner">CONNECT WALLET</span>
</div>
                 <div className="fancy-btn2">
  <span className="fancy-btn2-inner">BUY NOW</span>
</div>

              

            
            </div>
          </div>
        </div>

        <div className="buy-right">
          <img src={rightImg} alt="" />
        </div>
      </div>
    </>
  );
}
