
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
          <p className="text-xl text-muted-foreground">full stack web3 wizard</p>
        </header>

        <section className="mb-16">
          <h2 className="text-2xl font-semibold mb-6">about</h2>
          <div className="space-y-4">
            <p>
              hey, i'm arjun. i'm a full stack developer who loves building things that people actually use.
              i've been in the web and blockchain space for a while now, working with startups and building my own products along the way. i enjoy turning complex problems into clean, scalable solutions, and i care about writing code that's practical, not just pretty.
              when i'm not coding, i'm usually exploring a new tech rabbit hole, planning my next side project, or blasting old school rock and metal music. i believe in staying curious, building in public, and keeping things simple.
            </p>
            <p>
              my journey in software development began during my computer science studies, where i discovered 
              my love for both front-end user experiences and back-end system architecture. since then, i've 
              worked with startups and established companies to deliver high-quality software solutions.
            </p>
            <p>
              when i'm not coding, you can find me exploring new technologies, contributing to open source 
              projects, or enjoying the outdoors. i believe in continuous learning and staying up-to-date 
              with the latest industry trends and best practices.
            </p>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-2xl font-semibold mb-6">experience</h2>
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-medium mb-2">core fullstack web3 engineer</h3>
              <p className="text-muted-foreground mb-3">tria | august 2024 - present</p>
              <p className="pb-6">
                handling the web3 part, managing transactions, crosschain infra & account abstraction side of things.
                responsible for building and maintaining backend api's and smart contracts.
                leading the development of the core-part of the product - best path avs.
              </p>
            </div>
            
            <div>
              <h3 className="text-xl font-medium mb-2">full stack web3 engineer</h3>
              <p className="text-muted-foreground mb-3">pay3 | january 2023 - july 2024</p>
              <p className="pb-6">
                leading the architecture, development and maintenance of all things web3 at pay3.
                manage and building highly scalable nodejs backend infra.
              </p>
            </div>
            
            <div>
              <h3 className="text-xl font-medium mb-2">founding engineer, backend & web3</h3>
              <p className="text-muted-foreground mb-3">safle network pvt. ltd. | august 2019 - december 2022</p>
              <p>
                built authentication systems and scalable nodejs backend infra for safle network.
                built and maintained the web3 infra for safle network and smart contracts for safle token and safle id.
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
            <div>
              <h3 className="text-lg font-medium mb-2">walletx</h3>
              <p>
                walletx is an eip4337 account abstraction based smart wallet extension and is a winner of ethonline hackathon 2023.
                walletx offers completely gasless transactions using an advertisement infra. the users can watch an ad and enable gasless transactions.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-medium mb-2">blockutils</h3>
              <p>
                blockutils is a suite of tools for developers to build on Ethereum. right from all types of converters, wallet generation utilities to transaction simulation and contract interaction, blockutils is a swiss army knife for web3 devs.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-medium mb-2">asset tracker</h3>
              <p>
                asset tracker is a one-stop library for users to track their assets and holdings across multiple evm and non-evm chains. this library can be used to discover fungible/non-fungible assets, and transactions and also get their detailed information across supported chains.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-2xl font-semibold mb-6">contact</h2>
          <div className="space-y-2">
            <p>email: itsarjn@gmail.com</p>
            <p>linkedin: linkedin.com/in/itsarjn</p>
            <p>github: github.com/arjun-r34</p>
            <p>location: bangalore, india</p>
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
