import React, { useState } from 'react'
import { Menu, X } from 'lucide-react'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 w-full z-50 bg-dark-950/90 backdrop-blur-md border-b border-dark-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold gradient-text">Blueprint313</h1>
          </div>
          
          <nav className="hidden md:flex space-x-8">
            <a href="#tracks" className="text-gray-300 hover:text-primary-400 transition-colors">Tracks</a>
            <a href="#ai-engine" className="text-gray-300 hover:text-primary-400 transition-colors">AI Engine</a>
            <a href="#investments" className="text-gray-300 hover:text-primary-400 transition-colors">Investments</a>
            <a href="#pricing" className="text-gray-300 hover:text-primary-400 transition-colors">Pricing</a>
          </nav>
          
          <div className="hidden md:flex items-center space-x-4">
            <button className="btn-outline">Sign In</button>
            <button className="btn-primary">Join Now</button>
          </div>
          
          <button 
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-dark-800">
            <nav className="flex flex-col space-y-4">
              <a href="#tracks" className="text-gray-300 hover:text-primary-400 transition-colors">Tracks</a>
              <a href="#ai-engine" className="text-gray-300 hover:text-primary-400 transition-colors">AI Engine</a>
              <a href="#investments" className="text-gray-300 hover:text-primary-400 transition-colors">Investments</a>
              <a href="#pricing" className="text-gray-300 hover:text-primary-400 transition-colors">Pricing</a>
              <div className="flex flex-col space-y-2 pt-4">
                <button className="btn-outline">Sign In</button>
                <button className="btn-primary">Join Now</button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
