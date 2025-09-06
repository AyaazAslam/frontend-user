import React from 'react'
import WinnersBox from '../components/WinnersBox'

const Winners = () => {
  return (
    <div className="container">
      <div className="text-center text-white mb-4">
        <h1 className="text-4xl font-bold mb-2">Recent Winners</h1>
        <p className="text-xl">Congratulations to our lucky winners!</p>
      </div>

      <WinnersBox />
      
      <div className="card text-center">
        <h2 className="text-2xl font-bold mb-4">How to Win</h2>
        <div className="grid grid-3">
          <div>
            <h3 className="font-bold mb-2">1. Buy Tickets</h3>
            <p>Purchase tickets for Rs. 50 each</p>
          </div>
          <div>
            <h3 className="font-bold mb-2">2. Wait for Draw</h3>
            <p>Draws happen regularly</p>
          </div>
          <div>
            <h3 className="font-bold mb-2">3. Win Prizes</h3>
            <p>Check if you're a winner!</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Winners
