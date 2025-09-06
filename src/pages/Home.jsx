import React from 'react'
import Countdown from '../components/Countdown'
import TicketCard from '../components/TicketCard'
import WinnersBox from '../components/WinnersBox'
import BankInfo from '../components/BankInfo'
import { Sparkles, Star, Zap } from 'lucide-react'

const Home = () => {
  return (
    <div className="container">
      {/* Hero Section */}
      <div className="text-center text-white mb-8 animate-fadeInUp">
        <div className="flex justify-center items-center mb-4">
          <Sparkles className="h-12 w-12 text-yellow-400 animate-pulse mr-4" />
          <h1 className="text-6xl font-bold gradient-text">RS 50 Games</h1>
          <Sparkles className="h-12 w-12 text-yellow-400 animate-pulse ml-4" />
        </div>
        <p className="text-2xl mb-6 opacity-90">Your chance to win big! 🎰</p>
        <div className="flex justify-center items-center space-x-4 text-lg">
          <div className="flex items-center">
            <Star className="h-5 w-5 text-yellow-400 mr-2" />
            <span>Trusted Platform</span>
          </div>
          <div className="flex items-center">
            <Zap className="h-5 w-5 text-blue-400 mr-2" />
            <span>Instant Results</span>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-2 mb-8">
        <div className="card animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mr-4">
              <span className="text-white font-bold text-xl">⏰</span>
            </div>
            <h2 className="text-3xl font-bold gradient-text">Next Draw</h2>
          </div>
          <Countdown />
        </div>

        <div className="card animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-teal-600 rounded-full flex items-center justify-center mr-4">
              <span className="text-white font-bold text-xl">🎫</span>
            </div>
            <h2 className="text-3xl font-bold gradient-text">Buy Tickets</h2>
          </div>
          <TicketCard />
        </div>
      </div>

      {/* Secondary Content Grid */}
      <div className="grid grid-2">
        <div className="animate-fadeInUp" style={{ animationDelay: '0.6s' }}>
          <WinnersBox />
        </div>
        <div className="animate-fadeInUp" style={{ animationDelay: '0.8s' }}>
          <BankInfo />
        </div>
      </div>

      {/* Features Section */}
      <div className="mt-12">
        <div className="glass-card text-center animate-fadeInUp" style={{ animationDelay: '1s' }}>
          <h3 className="text-2xl font-bold mb-6 gradient-text">Why Choose RS 50 Games?</h3>
          <div className="grid grid-3">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-float">
                <span className="text-white text-2xl">🏆</span>
              </div>
              <h4 className="font-bold text-lg mb-2">Big Prizes</h4>
              <p className="text-sm opacity-80">Win up to Rs. 10,000 daily</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-float" style={{ animationDelay: '0.5s' }}>
                <span className="text-white text-2xl">⚡</span>
              </div>
              <h4 className="font-bold text-lg mb-2">Quick Results</h4>
              <p className="text-sm opacity-80">Results announced instantly</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-float" style={{ animationDelay: '1s' }}>
                <span className="text-white text-2xl">🔒</span>
              </div>
              <h4 className="font-bold text-lg mb-2">Secure & Fair</h4>
              <p className="text-sm opacity-80">100% transparent system</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
