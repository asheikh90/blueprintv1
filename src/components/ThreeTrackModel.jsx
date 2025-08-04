import React from 'react'
import { Users, GraduationCap, TrendingUp, ArrowRight } from 'lucide-react'

const tracks = [
  {
    icon: Users,
    title: "Operators",
    subtitle: "Build • Scale • Automate",
    description: "For entrepreneurs ready to build, scale, and automate their business with AI-powered tools, done-with-you builds, and private coaching.",
    features: [
      "AI MVP Development",
      "Business Automation",
      "Private Coaching",
      "Growth Strategies"
    ],
    color: "primary"
  },
  {
    icon: GraduationCap,
    title: "Learners",
    subtitle: "Skills • Growth • Mastery",
    description: "Master high-income skills like sales, AI implementation, branding, and marketing through hands-on training and real-world application.",
    features: [
      "Sales Training",
      "AI Agent Development",
      "Brand Building",
      "Marketing Mastery"
    ],
    color: "gold"
  },
  {
    icon: TrendingUp,
    title: "Investors",
    subtitle: "Fund • Partner • Profit",
    description: "Fund Shia-led ventures and get matched with high-potential opportunities for long-term returns in our ethical investment ecosystem.",
    features: [
      "Vetted Opportunities",
      "Sharia-Compliant Deals",
      "Community Due Diligence",
      "Long-term Returns"
    ],
    color: "white"
  }
]

const ThreeTrackModel = () => {
  return (
    <section id="tracks" className="section-padding bg-dark-900/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Three Paths to <span className="gradient-text">Success</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Whether you're building, learning, or investing, Blueprint313 has a path 
            designed for your journey in our faith-driven ecosystem.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {tracks.map((track, index) => {
            const Icon = track.icon
            const colorClasses = {
              primary: "border-primary-500/50 hover:border-primary-400",
              gold: "border-gold-500/50 hover:border-gold-400",
              white: "border-gray-500/50 hover:border-white"
            }
            
            const iconColors = {
              primary: "text-primary-400",
              gold: "text-gold-400",
              white: "text-white"
            }
            
            return (
              <div 
                key={index}
                className={`card ${colorClasses[track.color]} group cursor-pointer transform hover:scale-105`}
                style={{animationDelay: `${index * 0.2}s`}}
              >
                <div className="text-center mb-6">
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-dark-800 mb-4 group-hover:scale-110 transition-transform ${iconColors[track.color]}`}>
                    <Icon size={32} />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{track.title}</h3>
                  <p className={`text-sm font-semibold ${iconColors[track.color]}`}>
                    {track.subtitle}
                  </p>
                </div>
                
                <p className="text-gray-300 mb-6 leading-relaxed">
                  {track.description}
                </p>
                
                <ul className="space-y-3 mb-8">
                  {track.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-gray-300">
                      <ArrowRight size={16} className={`mr-3 ${iconColors[track.color]}`} />
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <button className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-300 ${
                  track.color === 'primary' ? 'btn-primary' :
                  track.color === 'gold' ? 'btn-secondary' :
                  'btn-outline'
                }`}>
                  Learn More
                </button>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default ThreeTrackModel
