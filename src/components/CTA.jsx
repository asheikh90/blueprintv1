import React from 'react'
import { ArrowRight, Star, Zap } from 'lucide-react'

const CTA = () => {
  return (
    <section className="section-padding bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary-500/10 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl animate-pulse-slow" style={{animationDelay: '1s'}}></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto text-center">
        <div className="animate-slide-up">
          <div className="flex items-center justify-center mb-6">
            <Star className="text-gold-400 mr-2" size={24} />
            <span className="text-gold-400 font-semibold">The Time is Now</span>
            <Star className="text-gold-400 ml-2" size={24} />
          </div>
          
          <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Ready to <span className="gradient-text">Break the Matrix</span>?
          </h2>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-4xl mx-auto leading-relaxed">
            Join 1000+ Shia entrepreneurs, operators, and investors building an 
            independent economic ecosystem. Your legacy starts with a single step.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
            <button className="btn-primary text-lg py-4 px-8 flex items-center group">
              Join the Movement
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={24} />
            </button>
            <button className="btn-secondary text-lg py-4 px-8 flex items-center">
              <Zap className="mr-2" size={24} />
              Start Free Trial
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-dark-900/50 backdrop-blur-sm border border-dark-700 rounded-xl p-6">
              <div className="text-2xl font-bold text-primary-400 mb-2">Faith-First</div>
              <div className="text-gray-300">Built on Islamic principles and values</div>
            </div>
            <div className="bg-dark-900/50 backdrop-blur-sm border border-dark-700 rounded-xl p-6">
              <div className="text-2xl font-bold text-gold-400 mb-2">Community-Owned</div>
              <div className="text-gray-300">Crowdfunded and controlled by members</div>
            </div>
            <div className="bg-dark-900/50 backdrop-blur-sm border border-dark-700 rounded-xl p-6">
              <div className="text-2xl font-bold text-white mb-2">Execution-Driven</div>
              <div className="text-gray-300">Results-focused with proven systems</div>
            </div>
          </div>
          
          <div className="mt-12 text-gray-400">
            <p className="mb-2">Trusted by entrepreneurs across the globe</p>
            <div className="flex items-center justify-center space-x-8 opacity-60">
              <span>🇺🇸 USA</span>
              <span>🇨🇦 Canada</span>
              <span>🇬🇧 UK</span>
              <span>🇦🇺 Australia</span>
              <span>🇦🇪 UAE</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CTA
