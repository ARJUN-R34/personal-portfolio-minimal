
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
          <p className="text-xl text-muted-foreground">full-stack web3 engineer | wallet & infra specialist</p>
        </header>

        <section className="mb-16">
          <h2 className="text-2xl font-semibold mb-6">about</h2>
          <div className="space-y-4">
            <p>
              hey, 👋🏼 i’m arjun — a full-stack developer who loves building products that people actually use.
              i’ve spent the past few years deep in the web and blockchain ecosystem, working with startups and crafting my own products from scratch.
            </p>
            <p>
              i enjoy turning complex systems into clean, scalable architectures, and i write code that’s practical, not ornamental. my core expertise lies in wallet infrastructure, account abstraction, and smart wallet development — building the rails for the next generation of web3 user experiences.
            </p>
            <p>
              when i’m not shipping code, you’ll probably find me exploring a new tech rabbit hole, sketching ideas for my next side project, or looping old-school rock and metal playlists. i believe in staying curious, building in public, and keeping things simple.
            </p>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-2xl font-semibold mb-6">experience</h2>
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-medium mb-2">core fullstack web3 engineer</h3>
              <p className="text-muted-foreground mb-3">tria | august 2024 → present</p>
              <p className="pb-6">
                leading the web3 side of tria — managing transactions, cross-chain infrastructure, and account abstraction.
                building and maintaining backend apis, smart contracts, and the core logic behind best path avs.
              </p>
            </div>
            
            <div>
              <h3 className="text-xl font-medium mb-2">full stack web3 engineer</h3>
              <p className="text-muted-foreground mb-3">pay3 | january 2023 → july 2024</p>
              <p className="pb-6">
                architected and maintained all web3 systems and backend infrastructure at pay3.
                managed and built highly scalable nodejs backend infra.
              </p>
            </div>
            
            <div>
              <h3 className="text-xl font-medium mb-2">founding engineer, backend & web3</h3>
              <p className="text-muted-foreground mb-3">safle network pvt. ltd. | august 2019 → december 2022</p>
              <p>
                built the authentication systems, node.js backend, and smart contracts powering safle network.
                developed and maintained safle’s wallet and identity infrastructure, including the safle token and safle id.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-2xl font-semibold mb-6">skills</h2>
          <div className="space-y-4">
            <div className="pb-6">
              <h3 className="text-lg font-medium mb-2">programming languages</h3>
              <p>javascript, typescript, solidity</p>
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
              <p>mongodb, redis, docker, git, jenkins</p>
            </div>

            <div className="pb-6">
              <h3 className="text-lg font-medium mb-2">web3 technologies</h3>
              <p>evm, solana, web3.js, ethers.js, hardhat, foundry, openzeppelin</p>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-2xl font-semibold mb-6">projects</h2>
          <div className="space-y-6">
            <div className="pb-6">
              <h3 className="text-lg font-medium mb-2">walletx | an erc-4337 account abstraction wallet extension — winner of ethonline 2023.</h3>
              <p>
                walletx offers gasless transactions powered by an ad-based infra layer.
                users can watch ads to cover gas fees, enabling a truly frictionless web3 experience.
              </p>
            </div>
            
            <div className="pb-6">
              <h3 className="text-lg font-medium mb-2">blockutils | a swiss-army toolkit for web3 developers</h3>
              <p>
                from converters and wallet generators to transaction simulators and contract interfaces.
                built to simplify ethereum development with plug-and-play utilities.
              </p>
            </div>
            
            <div className="pb-6">
              <h3 className="text-lg font-medium mb-2">asset tracker | a multi-chain portfolio tracking library</h3>
              <p>
                for discovering fungible and non-fungible assets.
                supports both evm and non-evm chains, offering unified asset and transaction insights.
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
