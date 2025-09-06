import React, { useState, useEffect } from 'react'
import { Clock, Zap } from 'lucide-react'

const Countdown = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  })

  useEffect(() => {
    // Set target date (next draw - example: 24 hours from now)
    const targetDate = new Date()
    targetDate.setHours(targetDate.getHours() + 24)

    const timer = setInterval(() => {
      const now = new Date().getTime()
      const distance = targetDate.getTime() - now

      if (distance > 0) {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000)
        })
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
        clearInterval(timer)
      }
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const timeUnits = [
    { value: timeLeft.days, label: 'Days', color: 'from-purple-500 to-pink-500' },
    { value: timeLeft.hours, label: 'Hours', color: 'from-blue-500 to-cyan-500' },
    { value: timeLeft.minutes, label: 'Minutes', color: 'from-green-500 to-emerald-500' },
    { value: timeLeft.seconds, label: 'Seconds', color: 'from-orange-500 to-red-500' }
  ]

  return (
    <div className="text-center">
      <div className="flex items-center justify-center mb-6">
        <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mr-3 animate-pulse">
          <Clock className="h-5 w-5 text-white" />
        </div>
        <span className="text-xl font-bold gradient-text">Next Draw In:</span>
      </div>
      
      <div className="grid grid-cols-4 gap-3 mb-6">
        {timeUnits.map((unit, index) => (
          <div 
            key={unit.label}
            className="relative bg-gradient-to-br from-white to-gray-50 rounded-2xl p-4 shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${unit.color} opacity-10 rounded-2xl`}></div>
            <div className="relative">
              <div className="text-3xl font-bold text-gray-800 mb-1">
                {unit.value.toString().padStart(2, '0')}
              </div>
              <div className="text-sm font-medium text-gray-600 uppercase tracking-wide">
                {unit.label}
              </div>
            </div>
            {unit.value === 0 && unit.label === 'Seconds' && (
              <div className="absolute -top-2 -right-2 w-4 h-4 bg-red-500 rounded-full animate-pulse"></div>
            )}
          </div>
        ))}
      </div>
      
      <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full p-4 text-white">
        <div className="flex items-center justify-center">
          <Zap className="h-5 w-5 mr-2 animate-pulse" />
          <span className="font-bold text-lg">Don't miss your chance to win!</span>
        </div>
      </div>
      
      <div className="mt-4 text-sm text-gray-600">
        <p>🎯 <strong>Next Prize Pool:</strong> Rs. 25,000</p>
        <p>🏆 <strong>Top Prize:</strong> Rs. 10,000</p>
      </div>
    </div>
  )
}

export default Countdown
