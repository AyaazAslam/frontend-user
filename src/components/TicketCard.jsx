import React from 'react'
import { Link } from 'react-router-dom'
import { Ticket, Star, Zap, Gift } from 'lucide-react'

const TicketCard = () => {
  const ticketOptions = [
    { count: 1, price: 50, discount: 0, popular: false },
    { count: 5, price: 250, discount: 0, popular: true },
    { count: 10, price: 500, discount: 50, popular: false }
  ]

  return (
    <div className="text-center">
      <div className="mb-6">
        <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-float">
          <Ticket className="h-8 w-8 text-white" />
        </div>
        <h3 className="text-2xl font-bold mb-2 gradient-text">Buy Your Tickets</h3>
        <p className="text-gray-600 mb-4">Only Rs. 50 per ticket</p>
      </div>
      
      <div className="space-y-4 mb-8">
        {ticketOptions.map((option, index) => (
          <div 
            key={option.count}
            className={`relative p-4 rounded-2xl border-2 transition-all duration-300 hover:scale-105 cursor-pointer ${
              option.popular 
                ? 'border-yellow-400 bg-gradient-to-r from-yellow-50 to-orange-50 shadow-lg' 
                : 'border-gray-200 bg-white hover:border-green-300'
            }`}
          >
            {option.popular && (
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-1 rounded-full text-xs font-bold">
                  MOST POPULAR
                </div>
              </div>
            )}
            
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mr-3">
                  <span className="text-white font-bold">{option.count}</span>
                </div>
                <div>
                  <div className="font-bold text-lg">{option.count} Ticket{option.count > 1 ? 's' : ''}</div>
                  {option.discount > 0 && (
                    <div className="text-sm text-green-600 font-medium">
                      Save Rs. {option.discount}!
                    </div>
                  )}
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-gray-800">Rs. {option.price}</div>
                {option.discount > 0 && (
                  <div className="text-sm text-gray-500 line-through">
                    Rs. {option.price + option.discount}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <Link to="/buy" className="btn btn-primary w-full mb-4">
        <Zap className="h-5 w-5" />
        Buy Now
      </Link>
      
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4 border border-blue-200">
        <div className="flex items-center justify-center text-sm text-gray-700 mb-2">
          <Star className="h-4 w-4 mr-2 text-yellow-500" />
          <span className="font-medium">More tickets = Higher chances to win!</span>
        </div>
        <div className="flex items-center justify-center text-xs text-gray-600">
          <Gift className="h-3 w-3 mr-1 text-green-500" />
          <span>Buy 10 tickets and get 1 FREE!</span>
        </div>
      </div>
    </div>
  )
}

export default TicketCard
