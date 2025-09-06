import React from 'react'
import { Trophy, Phone, Mail } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-8 mt-12">
      <div className="container">
        <div className="grid grid-3">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Trophy className="h-6 w-6 text-yellow-500" />
              <span className="text-xl font-bold">RS 50 Games</span>
            </div>
            <p>Your trusted lottery platform for exciting games and big wins!</p>
          </div>
          
          <div>
            <h3 className="font-bold mb-4">Contact Info</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>+92 300 1234567</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span>info@rs50games.com</span>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="font-bold mb-4">Quick Links</h3>
            <div className="space-y-2">
              <a href="/" className="block hover:text-yellow-400">Home</a>
              <a href="/buy" className="block hover:text-yellow-400">Buy Tickets</a>
              <a href="/winners" className="block hover:text-yellow-400">Winners</a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-4 text-center">
          <p>&copy; 2024 RS 50 Games. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
