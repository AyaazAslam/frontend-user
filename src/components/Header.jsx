import React from 'react'
import { Link } from 'react-router-dom'
import { Trophy, Home, CreditCard, Users } from 'lucide-react'

const Header = () => {
  return (
    <header className="bg-white shadow-lg">
      <div className="container">
        <nav className="flex items-center justify-between py-4">
          <Link to="/" className="flex items-center space-x-2">
            <Trophy className="h-8 w-8 text-yellow-500" />
            <span className="text-2xl font-bold text-gray-800">RS 50 Games</span>
          </Link>
          
          <div className="flex space-x-6">
            <Link to="/" className="flex items-center space-x-1 text-gray-600 hover:text-blue-600">
              <Home className="h-5 w-5" />
              <span>Home</span>
            </Link>
            <Link to="/buy" className="flex items-center space-x-1 text-gray-600 hover:text-blue-600">
              <CreditCard className="h-5 w-5" />
              <span>Buy Tickets</span>
            </Link>
            <Link to="/winners" className="flex items-center space-x-1 text-gray-600 hover:text-blue-600">
              <Users className="h-5 w-5" />
              <span>Winners</span>
            </Link>
          </div>
        </nav>
      </div>
    </header>
  )
}

export default Header
