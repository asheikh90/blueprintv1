import React from 'react'
import { TrendingUp, Users, Calendar, ArrowRight } from 'lucide-react'

const opportunities = [
  {
    name: "ForgeHQ",
    description: "AI-powered manufacturing optimization platform helping factories reduce waste and increase efficiency by 40%.",
    raise: "$150K",
    stage: "Series A",
    industry: "Manufacturing Tech",
    timeline: "Q2 2024",
    highlights: [
      "40% efficiency improvement proven",
      "3 Fortune 500 clients signed",
      "Sharia-compliant revenue model"
    ]
  },
  {
    name: "Calibration Franchise",
    description: "Halal food franchise system with proven unit economics and expansion-ready operations across 5 states.",
    raise: "$75K",
    stage: "Franchise Expansion",
    industry: "Food & Beverage",
    timeline: "Q1 2024",
    highlights: [
      "Proven franchise model",
      "35% profit margins",
      "Community-focused approach"
    ]
  }
]

const InvestmentOpportunities = () => {
  return (
    <section id="investments" className="section-padding bg-dark-900/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Current <span className="gradient-text">Investment Opportunities</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Vetted, Sharia-compliant investment opportunities from our community of 
            faith-driven entrepreneurs building the future.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {opportunities.map((opportunity, index) => (
            <div key={index} className="card group hover:border-primary-500/50">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold mb-2">{opportunity.name}</h3>
                  <div className="flex items-center space-x-4 text-sm text-gray-400">
                    <span className="flex items-center">
                      <TrendingUp size={16} className="mr-1" />
                      {opportunity.stage}
                    </span>
                    <span className="flex items-center">
                      <Calendar size={16} className="mr-1" />
                      {opportunity.timeline}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-primary-400">{opportunity.raise}</div>
                  <div className="text-sm text-gray-400">Target Raise</div>
                </div>
              </div>
              
              <p className="text-gray-300 mb-6 leading-relaxed">
                {opportunity.description}
              </p>
              
              <div className="mb-6">
                <div className="text-sm font-semibold text-gold-400 mb-3">Key Highlights</div>
                <ul className="space-y-2">
                  {opportunity.highlights.map((highlight, highlightIndex) => (
                    <li key={highlightIndex} className="flex items-center text-gray-300 text-sm">
                      <ArrowRight size={14} className="mr-2 text-primary-400" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="flex items-center justify-between pt-6 border-t border-dark-700">
                <span className="text-sm text-gray-400">{opportunity.industry}</span>
                <button className="btn-primary text-sm py-2 px-4">
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center">
          <button className="btn-secondary flex items-center mx-auto">
            View All Opportunities
            <ArrowRight className="ml-2" size={20} />
          </button>
        </div>
      </div>
    </section>
  )
}

export default InvestmentOpportunities
