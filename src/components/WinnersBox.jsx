import React from 'react'
import { Trophy, Award, Star, Crown, Sparkles } from 'lucide-react'

const WinnersBox = () => {
  const winners = [
    { id: 1, name: 'Ahmad Ali', amount: 'Rs. 10,000', ticket: 'T-001234', rank: 'gold' },
    { id: 2, name: 'Sara Khan', amount: 'Rs. 5,000', ticket: 'T-001235', rank: 'silver' },
    { id: 3, name: 'Muhammad Hassan', amount: 'Rs. 2,500', ticket: 'T-001236', rank: 'bronze' },
    { id: 4, name: 'Fatima Sheikh', amount: 'Rs. 1,000', ticket: 'T-001237', rank: 'normal' },
    { id: 5, name: 'Ali Raza', amount: 'Rs. 500', ticket: 'T-001238', rank: 'normal' }
  ]

  const getRankIcon = (rank) => {
    switch (rank) {
      case 'gold':
        return <Crown className="h-5 w-5 text-yellow-500" />
      case 'silver':
        return <Award className="h-5 w-5 text-gray-400" />
      case 'bronze':
        return <Award className="h-5 w-5 text-orange-600" />
      default:
        return <Star className="h-4 w-4 text-blue-500" />
    }
  }

  const getRankColor = (rank) => {
    switch (rank) {
      case 'gold':
        return 'from-yellow-100 to-yellow-200 border-yellow-400'
      case 'silver':
        return 'from-gray-100 to-gray-200 border-gray-400'
      case 'bronze':
        return 'from-orange-100 to-orange-200 border-orange-400'
      default:
        return 'from-blue-50 to-indigo-50 border-blue-300'
    }
  }

  return (
    <div className="card">
      <div className="flex items-center mb-6">
        <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-orange-600 rounded-full flex items-center justify-center mr-4 animate-pulse">
          <Trophy className="h-6 w-6 text-white" />
        </div>
        <div>
          <h2 className="text-3xl font-bold gradient-text">Recent Winners</h2>
          <p className="text-sm text-gray-600">Congratulations to our lucky players!</p>
        </div>
      </div>
      
      <div className="space-y-4">
        {winners.map((winner, index) => (
          <div 
            key={winner.id} 
            className={`relative p-4 rounded-2xl bg-gradient-to-r ${getRankColor(winner.rank)} border-l-4 transition-all duration-300 hover:scale-105 hover:shadow-lg`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center mr-4 ${
                  winner.rank === 'gold' ? 'bg-gradient-to-r from-yellow-400 to-yellow-600' :
                  winner.rank === 'silver' ? 'bg-gradient-to-r from-gray-400 to-gray-600' :
                  winner.rank === 'bronze' ? 'bg-gradient-to-r from-orange-400 to-orange-600' :
                  'bg-gradient-to-r from-blue-400 to-blue-600'
                }`}>
                  <span className="text-white font-bold text-lg">{index + 1}</span>
                </div>
                <div>
                  <div className="font-bold text-lg text-gray-800">{winner.name}</div>
                  <div className="text-sm text-gray-600 font-mono">{winner.ticket}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center justify-end mb-1">
                  {getRankIcon(winner.rank)}
                  <span className="ml-2 font-bold text-xl text-green-600">{winner.amount}</span>
                </div>
                {winner.rank === 'gold' && (
                  <div className="flex items-center text-xs text-yellow-600">
                    <Sparkles className="h-3 w-3 mr-1" />
                    <span>Grand Prize Winner!</span>
                  </div>
                )}
              </div>
            </div>
            
            {winner.rank === 'gold' && (
              <div className="absolute -top-2 -right-2">
                <div className="w-6 h-6 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center animate-pulse">
                  <Crown className="h-3 w-3 text-white" />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      
      <div className="mt-6 text-center">
        <div className="bg-gradient-to-r from-green-100 to-blue-100 rounded-xl p-4 border border-green-200">
          <div className="flex items-center justify-center mb-2">
            <Sparkles className="h-5 w-5 text-green-500 mr-2" />
            <span className="font-bold text-green-700">Congratulations to all winners! 🎉</span>
          </div>
          <p className="text-sm text-gray-600">
            Join the next draw and become our next winner!
          </p>
        </div>
      </div>
    </div>
  )
}

export default WinnersBox
