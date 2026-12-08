
import React, { useState, useEffect } from 'react';
import ThemeToggle from '../components/ThemeToggle';

const Index = () => {
  const [designerUrl, setDesignerUrl] = useState('');

  useEffect(() => {
    const currentHostname = window.location.hostname;
    const designerHostname = currentHostname.startsWith('www.') 
      ? currentHostname.replace('www.', 'ui.')
      : `ui.${currentHostname}`;
    setDesignerUrl(`https://${designerHostname}`);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors font-mono">
      <ThemeToggle />
      
      <div className="max-w-4xl mx-auto px-8 py-16">
        <header className="mb-16">
          <h1 className="text-4xl font-bold mb-4">arjun sasikumar</h1>
          <p className="text-xl text-muted-foreground">full-stack engineer building wallets and on-chain infrastructure.</p>
        </header>

        <section className="mb-16">
          <h2 className="text-2xl font-semibold mb-6">about</h2>
          <div className="space-y-4">
            <p>
              hey, 👋🏼 i’m arjun. i build wallets and integrate new chains. that work takes me from signing transactions and routing them across networks to making sense of on-chain data.
            </p>
            <p>
              away from the keyboard, i’m usually sketching a side project or looping an old-school rock and metal playlist.
            </p>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-2xl font-semibold mb-6">experience</h2>
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-medium mb-2">Core Fullstack Software Engineer</h3>
              <p className="text-muted-foreground mb-3">tria | august 2024 → present</p>
              <p className="pb-6">
                i own transaction handling and wallet data integrations across EVM networks, Solana, Bitcoin, Aptos, TRON, and XRP Ledger. i implemented BestPath routing and execution, plus EIP-7702 batching and sponsorship. i also built the Tria Earn vault indexer and APIs for Ethereum and Monad.
              </p>
            </div>
            
            <div>
              <h3 className="text-xl font-medium mb-2">full stack web3 engineer</h3>
              <p className="text-muted-foreground mb-3">pay3 | january 2023 → july 2024</p>
              <p className="pb-6">
                led the Uniswap integration and built a Node.js service that aggregates quotes from DEXs and fiat providers. published SDKs for onboarding players and handling payments in web3 games.
              </p>
            </div>
            
            <div>
              <h3 className="text-xl font-medium mb-2">founding engineer, backend & web3</h3>
              <p className="text-muted-foreground mb-3">safle network pvt. ltd. | august 2019 → december 2022</p>
              <p>
                built APIs for wallet clients and worked on the open-source Safle Vault SDK for client-side encryption and signing. built Asset Tracker to surface token balances, NFTs, and transaction history.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-2xl font-semibold mb-6">skills</h2>
          <div className="space-y-4">
            <div className="pb-6">
              <h3 className="text-lg font-medium mb-2">programming languages</h3>
              <p>typescript, javascript, solidity</p>
            </div>
            
            <div className="pb-6">
              <h3 className="text-lg font-medium mb-2">frontend technologies</h3>
              <p>react, next.js, webpack</p>
            </div>
            
            <div className="pb-6">
              <h3 className="text-lg font-medium mb-2">backend technologies</h3>
              <p>node.js, nest.js, rest apis, microservices, websockets</p>
            </div>
            
            <div className="pb-6">
              <h3 className="text-lg font-medium mb-2">databases & tools</h3>
              <p>postgresql, mongodb, redis, docker, git, jenkins</p>
            </div>

            <div className="pb-6">
              <h3 className="text-lg font-medium mb-2">web3 technologies</h3>
              <p>wallet integrations, ERC-4337, EIP-7702, ERC-4626, evm, solana, web3.js, ethers.js, hardhat, foundry, openzeppelin</p>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-2xl font-semibold mb-6">projects</h2>
          <div className="space-y-6">
            <div className="pb-6">
              <h3 className="text-lg font-medium mb-2">walletx | <a href="https://ethglobal.com/showcase/walletx-q8oxg" className="text-blue-500">ETHOnline 2023 Finalist</a></h3>
              <p>
                an ERC-4337 browser wallet with passkey signing and transaction batching. users can pay fees in ERC-20 tokens or watch an ad to cover gas.
              </p>
            </div>
            
            <div className="pb-6">
              <h3 className="text-lg font-medium mb-2">blockutils | ethereum developer tools</h3>
              <p>
                convert values, generate wallets, simulate transactions, and interact with contracts in one toolkit.
              </p>
            </div>
            
            <div className="pb-6">
              <h3 className="text-lg font-medium mb-2">asset tracker | a multi-chain portfolio tracking library</h3>
              <p>
                a library for reading token balances, NFTs, and transaction history across EVM and non-EVM chains.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-2xl font-semibold mb-6">contact</h2>
          <div className="space-y-2">
            <p>📧 email: itsarjn@gmail.com</p>
            <p>💼 linkedin: linkedin.com/in/itsarjn</p>
            <p>💻 github: github.com/arjun-r34</p>
            <p>🐦 twitter: twitter.com/itsarjn</p>
            <p>📅 schedule a call: https://cal.com/itsarjn</p>
            <p>📍 bangalore, india</p>
          </div>
        </section>

        <footer className="text-center text-sm text-muted-foreground">
          <p className="mb-4">
            <a href={designerUrl} className="text-blue-500" target="_blank" rel="noopener noreferrer">
              click here to visit the designer website
            </a>
          </p>
          <p>made with ❤️ by arjun</p>
        </footer>
      </div>
    </div>
  );
};

export default Index;
