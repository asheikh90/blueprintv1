import React from 'react'
import { MapPin, Briefcase, Store, Users } from 'lucide-react'

const features = [
  {
    icon: Briefcase,
    title: "Post Jobs",
    description: "List job openings and find qualified candidates within the Shia business community"
  },
  {
    icon: Users,
    title: "Hire Help",
    description: "Connect with skilled professionals for projects, consulting, or full-time positions"
  },
  {
    icon: Store,
    title: "Business Listing",
    description: "Get your local Shia business listed in our ecosystem directory for increased visibility"
  },
  {
    icon: MapPin,
    title: "Local Network",
    description: "Connect with other Shia business owners and entrepreneurs in your area"
  }
]

const FreeTier = () => {
  return (
    <section className="section-padding bg-dark-900/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Free for <span className="gradient-text">Local Businesses</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Supporting our local Shia business community with free access to essential 
            networking and hiring tools. Build connections, find talent, grow together.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div key={index} className="text-center group">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-500/20 rounded-full mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="text-primary-400" size={32} />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-300 leading-relaxed">{feature.description}</p>
              </div>
            )
          })}
        </div>
        
        <div className="bg-dark-900/50 backdrop-blur-sm border border-dark-700 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold mb-4">Ready to Get Listed?</h3>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            Join hundreds of Shia businesses already connected through Blueprint313. 
            It's completely free for local businesses to get started.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-primary">List Your Business</button>
            <button className="btn-outline">Post a Job</button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FreeTier
