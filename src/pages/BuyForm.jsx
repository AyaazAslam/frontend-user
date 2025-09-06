import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Ticket, User, Phone, CreditCard, ArrowLeft, Zap, Gift } from 'lucide-react'

const BuyForm = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    tickets: 1,
    amount: 50
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value,
      amount: name === 'tickets' ? value * 50 : prev.amount
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission
    console.log('Form submitted:', formData)
    alert('Ticket purchase request submitted! Please complete payment.')
    navigate('/')
  }

  const ticketOptions = [
    { count: 1, price: 50, discount: 0 },
    { count: 5, price: 250, discount: 0, popular: true },
    { count: 10, price: 500, discount: 50, bonus: true }
  ]

  return (
    <div className="container">
      <div className="text-center text-white mb-8 animate-fadeInUp">
        <div className="flex items-center justify-center mb-4">
          <button 
            onClick={() => navigate('/')}
            className="mr-4 p-2 bg-white/20 rounded-full hover:bg-white/30 transition-all duration-300"
          >
            <ArrowLeft className="h-6 w-6" />
          </button>
          <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center animate-float">
            <Ticket className="h-8 w-8 text-white" />
          </div>
        </div>
        <h1 className="text-5xl font-bold gradient-text mb-2">Buy Tickets</h1>
        <p className="text-xl opacity-90">Join the next draw and win big!</p>
      </div>

      <div className="grid grid-2 gap-8">
        {/* Form Section */}
        <div className="card animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
          <h2 className="text-2xl font-bold mb-6 gradient-text text-center">Your Information</h2>
          
          <form onSubmit={handleSubmit}>
            <div className="mb-6">
              <label className="block text-sm font-medium mb-3 text-gray-700">
                <User className="h-4 w-4 inline mr-2" />
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full p-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                placeholder="Enter your full name"
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium mb-3 text-gray-700">
                <Phone className="h-4 w-4 inline mr-2" />
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full p-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                placeholder="Enter your phone number"
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium mb-3 text-gray-700">
                <Ticket className="h-4 w-4 inline mr-2" />
                Number of Tickets
              </label>
              <select
                name="tickets"
                value={formData.tickets}
                onChange={handleChange}
                className="w-full p-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
              >
                {[1,2,3,4,5,6,7,8,9,10].map(num => (
                  <option key={num} value={num}>{num} Ticket{num > 1 ? 's' : ''}</option>
                ))}
              </select>
            </div>

            <button type="submit" className="btn btn-primary w-full">
              <CreditCard className="h-5 w-5" />
              Proceed to Payment
            </button>
          </form>
        </div>

        {/* Payment Summary */}
        <div className="card animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
          <h2 className="text-2xl font-bold mb-6 gradient-text text-center">Payment Summary</h2>
          
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 border border-blue-200 mb-6">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-700">Tickets Selected:</span>
                <span className="font-bold text-lg">{formData.tickets}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-700">Price per ticket:</span>
                <span className="font-bold">Rs. 50</span>
              </div>
              <div className="border-t border-gray-300 pt-4">
                <div className="flex justify-between items-center">
                  <span className="text-xl font-bold text-gray-800">Total Amount:</span>
                  <span className="text-3xl font-bold text-green-600">Rs. {formData.amount}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Ticket Options */}
          <div className="mb-6">
            <h3 className="text-lg font-bold mb-4 text-center">Quick Select</h3>
            <div className="space-y-3">
              {ticketOptions.map((option) => (
                <div 
                  key={option.count}
                  className={`p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 hover:scale-105 ${
                    formData.tickets === option.count 
                      ? 'border-blue-500 bg-blue-50' 
                      : 'border-gray-200 hover:border-blue-300'
                  }`}
                  onClick={() => setFormData(prev => ({ ...prev, tickets: option.count, amount: option.price }))}
                >
                  <div className="flex justify-between items-center">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mr-3">
                        <span className="text-white font-bold text-sm">{option.count}</span>
                      </div>
                      <div>
                        <div className="font-bold">{option.count} Ticket{option.count > 1 ? 's' : ''}</div>
                        {option.popular && (
                          <div className="text-xs text-yellow-600 font-medium">Most Popular</div>
                        )}
                        {option.bonus && (
                          <div className="text-xs text-green-600 font-medium">+1 Free Ticket!</div>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-lg">Rs. {option.price}</div>
                      {option.discount > 0 && (
                        <div className="text-sm text-green-600">Save Rs. {option.discount}</div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Benefits */}
          <div className="bg-gradient-to-r from-green-100 to-blue-100 rounded-xl p-4 border border-green-200">
            <h4 className="font-bold text-green-700 mb-3 flex items-center">
              <Gift className="h-4 w-4 mr-2" />
              What You Get:
            </h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Chance to win up to Rs. 10,000</li>
              <li>• Instant draw results</li>
              <li>• Secure payment processing</li>
              <li>• 24/7 customer support</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BuyForm
