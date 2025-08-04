import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import ThreeTrackModel from './components/ThreeTrackModel'
import AIEngine from './components/AIEngine'
import InvestmentOpportunities from './components/InvestmentOpportunities'
import PricingTiers from './components/PricingTiers'
import FreeTier from './components/FreeTier'
import EcosystemChat from './components/EcosystemChat'
import CTA from './components/CTA'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-dark-950">
      <Header />
      <Hero />
      <ThreeTrackModel />
      <AIEngine />
      <InvestmentOpportunities />
      <PricingTiers />
      <FreeTier />
      <EcosystemChat />
      <CTA />
      <Footer />
    </div>
  )
}

export default App
