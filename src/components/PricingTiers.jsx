import React from 'react'
import { Check, Star, Zap } from 'lucide-react'

const tiers = [
  {
    name: "Learner",
    price: "$50",
    period: "/month",
    description: "Master high-income skills with hands-on training",
    features: [
      "Sales training & certification",
      "AI agent development course",
      "Brand building workshops",
      "Marketing mastery program",
      "Community access",
      "Monthly group coaching"
    ],
    popular: false,
    cta: "Start Learning"
  },
  {
    name: "Operator",
    price: "$350-500",
    period: "/month",
    description: "Full done-with-you builds and private coaching",
    features: [
      "Everything in Learner",
      "AI MVP development",
      "Done-with-you business builds",
      "Private 1-on-1 coaching",
      "Business automation setup",
      "Priority AI matching",
      "Direct access to investors"
    ],
    popular: true,
    cta: "Scale Your Business"
  }
]

const PricingTiers = () => {
  return (
    <section id="pricing" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Choose Your <span className="gradient-text">Path</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Flexible pricing designed to grow with your journey. Start learning, 
            then scale to full operator status when you're ready.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {tiers.map((tier, index) => (
            <div 
              key={index}
              className={`relative card ${tier.popular ? 'border-primary-500/50 scale-105' : ''} group`}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-primary-500 to-gold-500 text-dark-900 px-4 py-1 rounded-full text-sm font-semibold flex items-center">
                    <Star size={16} className="mr-1" />
                    Most Popular
                  </div>
                </div>
              )}
              
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
                <div className="flex items-baseline justify-center mb-4">
                  <span className="text-4xl font-bold">{tier.price}</span>
                  <span className="text-gray-400 ml-1">{tier.period}</span>
                </div>
                <p className="text-gray-300">{tier.description}</p>
              </div>
              
              <ul className="space-y-4 mb-8">
                {tier.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center">
                    <Check className="text-primary-400 mr-3 flex-shrink-0" size={20} />
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <button className={`w-full py-4 px-6 rounded-lg font-semibold transition-all duration-300 ${
                tier.popular ? 'btn-primary' : 'btn-outline'
              }`}>
                {tier.cta}
              </button>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <p className="text-gray-400 mb-4">
            All plans include access to our AI-powered matching system and community
          </p>
          <button className="text-primary-400 hover:text-primary-300 font-semibold">
            Compare all features →
          </button>
        </div>
      </div>
    </section>
  )
}

export default PricingTiers
