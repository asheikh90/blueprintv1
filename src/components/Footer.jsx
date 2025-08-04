import React from 'react'
import { Mail, MessageCircle, Globe, ArrowRight } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-dark-950 border-t border-dark-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold gradient-text mb-4">Blueprint313</h3>
            <p className="text-gray-300 mb-6 max-w-md">
              The first Shia-led business platform where faith meets entrepreneurship. 
              Building an independent economic ecosystem rooted in ethics, community, and execution.
            </p>
            <div className="flex space-x-4">
              <button className="bg-dark-800 hover:bg-dark-700 p-3 rounded-lg transition-colors">
                <Mail className="text-primary-400" size={20} />
              </button>
              <button className="bg-dark-800 hover:bg-dark-700 p-3 rounded-lg transition-colors">
                <MessageCircle className="text-primary-400" size={20} />
              </button>
              <button className="bg-dark-800 hover:bg-dark-700 p-3 rounded-lg transition-colors">
                <Globe className="text-primary-400" size={20} />
              </button>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Platform</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-300 hover:text-primary-400 transition-colors">For Operators</a></li>
              <li><a href="#" className="text-gray-300 hover:text-primary-400 transition-colors">For Learners</a></li>
              <li><a href="#" className="text-gray-300 hover:text-primary-400 transition-colors">For Investors</a></li>
              <li><a href="#" className="text-gray-300 hover:text-primary-400 transition-colors">AI Engine</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Company</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-300 hover:text-primary-400 transition-colors">About Us</a></li>
              <li><a href="#" className="text-gray-300 hover:text-primary-400 transition-colors">Our Story</a></li>
              <li><a href="#" className="text-gray-300 hover:text-primary-400 transition-colors">Community</a></li>
              <li><a href="#" className="text-gray-300 hover:text-primary-400 transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-dark-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2024 Blueprint313. Built with faith, powered by community.
            </div>
            <div className="flex items-center space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors">Terms of Service</a>
              <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors">Sharia Compliance</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
