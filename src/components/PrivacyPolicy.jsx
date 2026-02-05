import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import '../css/PrivacyPolicy.css';

const PrivacyPolicy = () => {
  return (
    <div className="legal-page">
      <Navbar />
      <div className="legal-content">
        <div className="container">
          <h1>Privacy Policy – Aerux Ecosystem</h1>
          <p>This Privacy Policy explains how Aerux collects, uses, stores, and protects information in connection with access to and use of the Aerux ecosystem, including its blockchain-based infrastructure, applications, platforms, smart contracts, wallets, and the URX utility token collectively, the Ecosystem. By accessing or using the Ecosystem, you acknowledge that you have read, understood, and agreed to this Policy.</p>

          <p>Aerux is a decentralized, blockchain-powered digital payment and rewards infrastructure built on the Binance Smart Chain (BSC). Due to the decentralized nature of blockchain technology, Aerux does not collect or control personal data in the same manner as traditional centralized platforms. We do not require Users to create accounts, submit identity documents, or provide personally identifiable information unless voluntarily provided by the User or required by applicable law.</p>

          <p>Aerux may collect limited non-personal and technical information, including blockchain wallet addresses, transaction hashes, smart contract interactions, timestamps, and publicly available on-chain data. This information is inherently public on the blockchain and is not controlled, altered, or deleted by Aerux. Aerux may also collect limited off-chain data such as device type, browser information, IP address, or usage analytics solely for platform security, functionality improvement, and system integrity.</p>

          <p>Any information collected is used strictly to operate, maintain, secure, and improve the Ecosystem, including facilitating transactions, enabling staking mechanisms, preventing fraud, monitoring network performance, and ensuring compliance with applicable legal obligations. Aerux does not sell, rent, or trade user data to third parties and does not use personal data for advertising or profiling purposes.</p>

          <p>Aerux may interact with third-party platforms, decentralized applications, wallets, or service providers. Such third parties operate independently and have their own privacy practices. Aerux is not responsible for the privacy policies, data handling, or security practices of any third-party services accessed through the Ecosystem.</p>

          <p>Blockchain transactions executed through the Ecosystem are immutable and irreversible by design. As a result, Aerux cannot modify, delete, or erase blockchain data once it has been recorded on-chain. Users acknowledge and accept that blockchain-based data may remain permanently accessible.</p>

          <p>Aerux implements reasonable technical and organizational measures to protect any off-chain data against unauthorized access, loss, misuse, or alteration. However, no system is entirely secure, and Aerux does not guarantee absolute security of data, particularly in relation to decentralized networks, smart contracts, or user-managed wallets.</p>

          <p>Users are solely responsible for maintaining the confidentiality and security of their private keys, wallet credentials, and access devices. Aerux does not have access to private keys and cannot recover lost wallets or credentials.</p>

          <p>This Policy does not grant Users rights to request deletion or modification of blockchain-based data due to the immutable nature of distributed ledger technology. Where applicable and legally required, Users may request access to or correction of off-chain data held by Aerux, subject to verification and legal limitations.</p>

          <p>Aerux reserves the right to modify or update this Privacy Policy at any time to reflect changes in technology, legal requirements, or ecosystem operations. Any updates will become effective upon publication, and continued use of the Ecosystem constitutes acceptance of the revised Policy.</p>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;