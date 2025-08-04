import React from 'react'
import { Brain, Zap, Target, Network, ArrowRight } from 'lucide-react'

const features = [
  {
    icon: Target,
    title: "Smart Matching",
    description: "AI analyzes your profile, skills, and goals to match you with perfect opportunities, partners, and investments."
  },
  {
    icon: Network,
    title: "Auto-Networking",
    description: "Automatically connect with complementary members based on mutual value and shared objectives."
  },
  {
    icon: Zap,
    title: "Deal Flow",
    description: "Get notified of investment opportunities, job openings, and partnerships that align with your criteria."
  },
  {
    icon: Brain,
    title: "Predictive Analytics",
    description: "Leverage AI insights to predict market trends, optimize strategies, and maximize success rates."
  }
]

const AIEngine = () => {
  return (
    <section id="ai-engine" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="animate-slide-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              AI-Powered <span className="gradient-text">Economic Engine</span>
            </h2>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Our intelligent matching system works 24/7 to connect the right people 
              with the right opportunities. No more endless networking events or 
              cold outreach – let AI do the heavy lifting.
            </p>
            
            <div className="space-y-6">
              {features.map((feature, index) => {
                const Icon = feature.icon
                return (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-primary-500/20 rounded-lg flex items-center justify-center">
                      <Icon className="text-primary-400" size={24} />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                      <p className="text-gray-300">{feature.description}</p>
                    </div>
                  </div>
                )
              })}
            </div>
            
            <button className="btn-primary mt-8 flex items-center">
              See AI in Action
              <ArrowRight className="ml-2" size={20} />
            </button>
          </div>
          
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-primary-500/20 to-gold-500/20 rounded-3xl blur-3xl"></div>
            <div className="relative bg-dark-900/50 backdrop-blur-sm border border-dark-700 rounded-3xl p-8">
              <div className="text-center mb-8">
                <Brain className="text-primary-400 mx-auto mb-4" size={48} />
                <h3 className="text-2xl font-bold mb-2">Blueprint AI</h3>
                <p className="text-gray-400">Your Personal Economic Assistant</p>
              </div>
              
              <div className="space-y-4">
                <div className="bg-dark-800/50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-400">Today's Matches</span>
                    <span className="text-primary-400 font-semibold">12 New</span>
                  </div>
                  <div className="text-sm text-gray-300">
                    • 3 Investment Opportunities<br />
                    • 5 Potential Partners<br />
                    • 4 Job Matches
                  </div>
                </div>
                
                <div className="bg-dark-800/50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-400">Success Rate</span>
                    <span className="text-gold-400 font-semibold">94%</span>
                  </div>
                  <div className="w-full bg-dark-700 rounded-full h-2">
                    <div className="bg-gradient-to-r from-primary-500 to-gold-500 h-2 rounded-full" style={{width: '94%'}}></div>
                  </div>
                </div>
                
                <div className="bg-dark-800/50 rounded-lg p-4">
                  <div className="text-sm text-gray-400 mb-2">Next Recommendation</div>
                  <div className="text-sm text-gray-300">
                    Connect with Ahmad K. - 89% compatibility for your SaaS project
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AIEngine
