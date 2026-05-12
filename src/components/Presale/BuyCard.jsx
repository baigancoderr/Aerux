import React, { useState, useEffect } from "react";
import "./BuyCard.css";

import usdtIcon from "../../assets/presale/usdt.png";
import aeruxIcon from "../../assets/presale/aerux.png";
import tokenIcon from "../../assets/presale/usdt.png";
import rightImg from "../../assets/presale/abcd.png";
import "../../components/btn/FancyButton.css";

import "../../components/btn/FancyButton2.css";

import "./connect";

import {
  useAppKit,
  useAppKitAccount,
  useAppKitProvider,
} from "@reown/appkit/react";
import { BrowserProvider, Contract, ethers } from "ethers";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  MIN_INVESTMENT_USD,
  USDT_ADDRESS,
  PRESALE_ADDRESS,
  TOKEN_ADDRESS,
} from "./utils/constants";
import { PRESALE_ABI, TOKEN_ABI, USDT_ABI } from "./utils/presaleABI";

export default function BuyCard() {
  const { address } = useAppKitAccount();
  const { open } = useAppKit();
  const { walletProvider } = useAppKitProvider("eip155");

  const [loading, setLoading] = useState(false);
  const [usdtAmount, setUsdtAmount] = useState("");
  const [tokenAmount, setTokenAmount] = useState("");
  const [price, setPrice] = useState(0);
  const [usdtBalance, setUsdtBalance] = useState("0");
  const [smcBalance, setSMCBalance] = useState("0");
  const [isApproved, setIsApproved] = useState(false);
  const [error, setError] = useState("");

  // Fetch price for calculation
  const fetchPrice = async () => {
    try {
      const presaleContract = new Contract(
        PRESALE_ADDRESS,
        PRESALE_ABI,
        new ethers.JsonRpcProvider("https://bsc-dataseed.binance.org/"),
      );
      const tokenPrice = await presaleContract.tokensPerUSDT();
      setPrice(Number(tokenPrice) / 10**18 ? 1 / (Number(tokenPrice) / 10**18) : 0);
    } catch (err) {
      console.error(err);
    }
  };

  const calculateTokenAmount = (usdt) =>
    price > 0 ? (parseFloat(usdt) / price).toFixed(2) : "0.00";

  const handleUsdtInput = (value) => {
    let cleaned = value.replace(/[^0-9.]/g, "").replace(/(\..*?)\./g, "$1");
    if (cleaned.includes(".")) {
      const [int, dec] = cleaned.split(".");
      cleaned = int + "." + dec.slice(0, 2);
    }
    setUsdtAmount(cleaned);
    setTokenAmount(calculateTokenAmount(cleaned));
  };

  // Fetch balances + allowance
  const fetchData = async () => {
    if (!address || !walletProvider) return;
    try {
      const provider = new BrowserProvider(walletProvider);
      const signer = await provider.getSigner();

      const usdtContract = new Contract(USDT_ADDRESS, USDT_ABI, signer);
      const tokenContract = new Contract(TOKEN_ADDRESS, TOKEN_ABI, signer);

      const [usdtBal, tokenBal, allowance] = await Promise.all([
        usdtContract.balanceOf(address),
        tokenContract.balanceOf(address),
        usdtContract.allowance(address, PRESALE_ADDRESS),
      ]);

      setUsdtBalance(ethers.formatUnits(usdtBal, 18));
      setSMCBalance(ethers.formatUnits(tokenBal, 18));

      const required = ethers.parseUnits(usdtAmount || "0", 18);
      setIsApproved(allowance >= required);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchPrice();
    if (address) fetchData();
  }, [address, usdtAmount]);

  // Check USDT allowance
  const checkAllowance = async () => {
    if (!address) return;
    try {
      const ethersProvider = new BrowserProvider(walletProvider);
      const signer = await ethersProvider.getSigner();
      const usdtContract = new Contract(USDT_ADDRESS, USDT_ABI, signer);
      const allowance = await usdtContract.allowance(address, PRESALE_ADDRESS);
      const requiredAmount = ethers.parseUnits(usdtAmount || "0", 18);
      setIsApproved(allowance >= requiredAmount);
    } catch (error) {
      console.error("Error checking allowance:", error);
      setError("Failed to check allowance");
      toast.error("Failed to check allowance", {
        position: "top-right",
        autoClose: 5000,
      });
    }
  };

  // Approve USDT
  const approveUSDT = async () => {
    if (!address) {
      setError("Please connect your wallet");
      toast.error("Please connect your wallet", {
        position: "top-right",
        autoClose: 5000,
      });
      return;
    }
    if (!usdtAmount || parseFloat(usdtAmount) < MIN_INVESTMENT_USD) {
      setError(`Minimum investment is $${MIN_INVESTMENT_USD}`);
      toast.error(`Minimum investment is $${MIN_INVESTMENT_USD}`, {
        position: "top-right",
        autoClose: 5000,
      });
      return;
    }
    setLoading(true);
    setError("");
    try {
      const ethersProvider = new BrowserProvider(walletProvider);
      const signer = await ethersProvider.getSigner();
      const usdtContract = new Contract(USDT_ADDRESS, USDT_ABI, signer);
      const amount = ethers.parseUnits(usdtAmount, 18);
      const tx = await usdtContract.approve(PRESALE_ADDRESS, amount);
      await tx.wait();
      setIsApproved(true);
      toast.success("USDT approved successfully!", {
        position: "top-right",
        autoClose: 5000,
      });
    } catch (error) {
      console.error("Error approving USDT:", error);
      const errorMessage =
        error.code === 4001
          ? "Transaction rejected by user"
          : `Failed to approve USDT`;
      setError(errorMessage);
      toast.error(errorMessage, {
        position: "top-right",
        autoClose: 5000,
      });
    } finally {
      setLoading(false);
    }
  };

  // Buy with USDT
  const buyWithUSDT = async () => {
    if (!address) {
      setError("Please connect your wallet");
      toast.error("Please connect your wallet", {
        position: "top-right",
        autoClose: 5000,
      });
      return;
    }
    
    if (!usdtAmount || parseFloat(usdtAmount) < MIN_INVESTMENT_USD) {
      setError(`Minimum investment is $${MIN_INVESTMENT_USD}`);
      toast.error(`Minimum investment is $${MIN_INVESTMENT_USD}`, {
        position: "top-right",
        autoClose: 5000,
      });
      return;
    }
    if (parseFloat(usdtBalance) < parseFloat(usdtAmount)) {
      setError("Insufficient USDT balance");
      toast.error("Insufficient USDT balance", {
        position: "top-right",
        autoClose: 5000,
      });
      return;
    }
    setLoading(true);
    setError("");
    try {
      const ethersProvider = new BrowserProvider(walletProvider);
      const signer = await ethersProvider.getSigner();
      const presaleContract = new Contract(
        PRESALE_ADDRESS,
        PRESALE_ABI,
        signer,
      );
      const amount = ethers.parseUnits(usdtAmount, 18);
      const tx = await presaleContract.buyWithUSDT(amount);
      await tx.wait();
      setUsdtAmount("");
      setTokenAmount("");
      await Promise.all([
        fetchPresaleInfo(),
        fetchUsdtBalance(),
        fetchSMCBalance(),
      ]);

      toast.success("Purchase successful!", {
        position: "top-right",
        autoClose: 5000,
      });
    } catch (error) {
      console.error("Error buying with USDT:", error);
      const errorMessage =
        error.code === 4001
          ? "Transaction rejected by user"
          : `Failed to complete purchase`;
      setError(errorMessage);
      toast.error(errorMessage, {
        position: "top-right",
        autoClose: 5000,
      });
    } finally {
      setLoading(false);
    }
  };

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
              Amount You Pay{" "}
              <span>({parseFloat(usdtBalance).toFixed(2)} USDT)</span>
            </label>

            <div className="input-wrapper">
              <div className="input-box">
                <div className="left-area">
                  <img src={tokenIcon} className="input-icon" alt="" />
                </div>
                <div className="divider"></div>
                <input
                  type="text"
                  value={usdtAmount}
                  onChange={(e) => handleUsdtInput(e.target.value)}
                  placeholder="Enter USDT Amount"
                />
              </div>
            </div>

            {/* INPUT 2 WRAPPER */}
            <label className="input-label">
              Amount You Get{" "}
              <span>(B{parseFloat(smcBalance).toFixed(2)} URX) </span>
            </label>

            <div className="input-wrapper">
              <div className="input-box">
                <div className="left-area">
                  <img src={aeruxIcon} className="input-icon" alt="" />
                </div>
                <div className="divider"></div>
                <input
                  type="text"
                  value={tokenAmount}
                  placeholder="Aerux Amount"
                />
              </div>
            </div>

            {/* <div className="btn-wrap btn-wrap-1">
                <button className="border-btn btn-1">CONNECT WALLET</button>
              </div> */}

            <div className="button-row">
              <button className="fancy-btn1" onClick={() => open()}>
                <span className="fancy-btn1-inner">
                  {address
                    ? `${address.slice(0, 4)}...${address.slice(-4)}`
                    : "Connect"}{" "}
                </span>
              </button>
              <button
                className="fancy-btn2"
                onClick={isApproved ? buyWithUSDT : approveUSDT}
              >
                <span className="fancy-btn2-inner">
                  {loading
                    ? "Processing..."
                    : isApproved
                      ? "Buy Now"
                      : "Approve USDT"}
                </span>
              </button>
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
