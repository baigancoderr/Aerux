import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import '../css/Disclaimer.css';

const Disclaimer = () => {
  return (
    <div className="legal-page">
      <Navbar />
      <div className="legal-content">
        <div className="container">
          <h1>Disclaimer</h1>
          <p>Aerux is a blockchain-based, decentralized digital ecosystem that allows making subscription payments, digital payments, and automatic rewards, affiliate rewards, and staking utilities with the help of its own utility token, URX. URX is a utility token with no functional purpose other than being a consumer good within the Aerux ecosystem and not an investment, security, equity interest, derivative, or any other profit-sharing instrument and does not offer financial rewards or price increases to its holders. Engaging in the Aerux ecosystem carries with it the inherent risks of (but not limited to) market volatility, risky smart contracts, technical malfunctions, congestion on the network, cybersecurity concerns, and unpredictable regulatory matters across various jurisdictions. Any blockchain transactions are permanent and irreversible, and Aerux cannot reverse, edit, or retrieve transactions that had been made. Aerux does not provide any representations or warranties on the availability of the platform, token value, or potential reward results, or future developments of the ecosystem, such as exchanges, proprietary blockchain infrastructure, or real-life integrations. It is up to the users to be responsible in ensuring that they keep their wallets, private keys and access credentials secure, and ensure that they are completely compliant with the nature of the laws, regulations and even taxation in their respective jurisdictions. The users of the Aerux ecosystem realize and agree that all the risks associated with the ecosystem are involved and that they are fully free to enter and use the services at their own responsibility and discretion upon witnessing the warning notices.</p>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Disclaimer;