import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import '../css/TermsAndConditions.css';

const TermsAndConditions = () => {
  return (
    <div className="legal-page">
      <Navbar />
      <div className="legal-content">
        <div className="container">
          <h1>Terms and Conditions - Aerux Ecosystem</h1>
          <p>These Terms and Conditions are used to gain access to, use and participate in the Aerux ecosystem, its blockchain-based infrastructure, platforms, applications, smart contracts, digital wallets, staking systems and the native utility token URX (herein referred to as the Ecosystem). Your use of or access to the Ecosystem of any kind, whether holding, transferring, staking, or using URX or not, you are entered into a legally binding relationship with these Terms by having read, comprehended, and accepted them. Failure to accept such Terms means that you should not use the Ecosystem.</p>

          <p>Aerux is a decentralized digital payments and reward infrastructure that is based on Binance Smart Chain (BSC) and is intended to operate as subscription-based payments, automated rewarding, affiliate and referral rewards, peer to peer transfers, staking systems, and cross platform digital transactions. Aerux is not a bank, a financial institution, a money services business, a financial investment or custodial service provider or a financial, investment, legal or tax advisor. Every service is availed on an as-is and as-available basis without warranty in any form.</p>

          <p>The URX token will be a utility token that is purely meant to be used in the Aerux Ecosystem in a functional manner. URX is not a form of equity, ownership interest, security, derivative, profit sharing tool or entitlement to dividends or guaranteed returns. The market conditions, adoption of the ecosystem and technological development are subject to the value, utility, and availability of the URX, and it can change or be withdrawn without prior notice. Aerux has no promises and assurances about the value of tokens, stable pricing, and ultimate usefulness.</p>

          <p>Any processes in the Ecosystem are carried out in decentralized smart contracts and stored permanently on the blockchain. Blockchain transactions are non-reversible, and users accept the fact that Aerux cannot undo, update or recover transactions once made. Aerux will not bear the burden of transaction errors, wrong wallet addresses, failures of third party platforms, service interruption, and losses linked to utilization of external applications incorporated into Ecosystem.</p>

          <p>Businesses, creators, and platforms use the Ecosystem to pay their customers via automated smart contracts by awarding rewards, earning commission, and cashback. Enrollment in these programs does not mean any earnings or other reward of any sort, and Aerux is not in charge or responsible of the reward structure, eligibility or reward results that are decided by third party participants.</p>

          <p>Aerux can also support staking which enables Users to lock or allocate URX in exchange of protocol-defined rewards. The staking rewards are dynamic and can fluctuate over time, as well as not promised. Users are aware of the fact that staking is associated with risks, among them, the risk of market volatility, the vulnerability of smart contracts, the alteration of a protocol, and the total or partial loss of tokens. The losses, which will occur due to staking participation, will not be covered by Aerux.</p>

          <p>Users have a sole responsibility of keeping the security of their wallets, private keys, credentials and devices. The loss of personal keys, unauthorized access or compromised wallets can lead to irreversible loss of URX, and Aerux has no liability. It is also the duty of the users to ensure that all the relevant laws, regulations, and tax requirements are observed in their respective jurisdictions.</p>

          <p>At its own will, Aerux has the right to make changes, enhance, or suspend or withdraw any feature of the Ecosystem, including the possibility of developing its proprietary blockchain infrastructure, exchange services, or connections to virtual or physical real-world objects. These are fictitious developments that are not guaranteed. When the Ecosystem is used after any change, this is deemed to be accepted in place of the amended Terms.</p>

          <p>As far as the law allows, Aerux denies all liability of direct, indirect, incidental, consequential, or special damages due to use of the Ecosystem, loss of funds, loss of profits, loss of data, or business disruption. It is up to the users to access and use the Ecosystem at their own peril.</p>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default TermsAndConditions;