import React, { useState } from 'react'
import { MessageCircle, Send, Bot, User } from 'lucide-react'

const EcosystemChat = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    {
      type: 'bot',
      content: "Assalamu alaikum! I'm Blueprint AI. I can help you find your perfect fit in our ecosystem. Are you looking to build, learn, or invest?"
    }
  ])
  const [inputValue, setInputValue] = useState('')

  const handleSendMessage = () => {
    if (!inputValue.trim()) return
    
    const newMessages = [
      ...messages,
      { type: 'user', content: inputValue },
      { 
        type: 'bot', 
        content: "Based on your interests, I'd recommend starting with our Learner track to build foundational skills, then transitioning to Operator when you're ready to scale. Would you like me to show you specific opportunities that match your profile?"
      }
    ]
    
    setMessages(newMessages)
    setInputValue('')
  }

  return (
    <section className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Find Your <span className="gradient-text">Perfect Fit</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Not sure which path is right for you? Chat with Blueprint AI to discover 
            your ideal role in our ecosystem based on your goals and experience.
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <div className="bg-dark-900/50 backdrop-blur-sm border border-dark-700 rounded-2xl overflow-hidden">
            <div className="bg-gradient-to-r from-primary-600 to-primary-500 p-4">
              <div className="flex items-center">
                <Bot className="text-white mr-3" size={24} />
                <div>
                  <h3 className="text-white font-semibold">Blueprint AI Assistant</h3>
                  <p className="text-primary-100 text-sm">Your personal ecosystem guide</p>
                </div>
              </div>
            </div>
            
            <div className="h-96 overflow-y-auto p-6 space-y-4">
              {messages.map((message, index) => (
                <div key={index} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`flex items-start space-x-3 max-w-xs lg:max-w-md ${message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                    <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                      message.type === 'user' ? 'bg-primary-500' : 'bg-dark-700'
                    }`}>
                      {message.type === 'user' ? <User size={16} /> : <Bot size={16} />}
                    </div>
                    <div className={`rounded-lg p-3 ${
                      message.type === 'user' 
                        ? 'bg-primary-500 text-white' 
                        : 'bg-dark-800 text-gray-300'
                    }`}>
                      {message.content}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="border-t border-dark-700 p-4">
              <div className="flex space-x-3">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Tell me about your goals and experience..."
                  className="flex-1 bg-dark-800 border border-dark-600 rounded-lg px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-primary-500"
                />
                <button
                  onClick={handleSendMessage}
                  className="bg-primary-500 hover:bg-primary-600 text-white p-2 rounded-lg transition-colors"
                >
                  <Send size={20} />
                </button>
              </div>
            </div>
          </div>
          
          <div className="text-center mt-8">
            <p className="text-gray-400 text-sm">
              This is a demo of our AI assistant. The full version provides personalized recommendations 
              based on your complete profile and ecosystem data.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default EcosystemChat
