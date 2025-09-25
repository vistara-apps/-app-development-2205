import React from 'react'

const PortfolioChart = () => {
  // Simplified chart representation using CSS
  const chartData = [
    { day: 'Mon', value: 65 },
    { day: 'Tue', value: 78 },
    { day: 'Wed', value: 72 },
    { day: 'Thu', value: 85 },
    { day: 'Fri', value: 91 },
    { day: 'Sat', value: 88 },
    { day: 'Sun', value: 95 },
  ]

  return (
    <div className="relative h-48">
      {/* Chart Grid */}
      <div className="absolute inset-0 flex flex-col justify-between">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="border-t border-gray-800 border-opacity-50"></div>
        ))}
      </div>
      
      {/* Chart Bars */}
      <div className="relative h-full flex items-end justify-between px-2">
        {chartData.map((data, index) => (
          <div key={index} className="flex flex-col items-center space-y-2 flex-1">
            <div 
              className="w-8 bg-gradient-to-t from-primary-600 to-primary-400 rounded-t-sm transition-all duration-300 hover:from-primary-500 hover:to-primary-300"
              style={{ height: `${data.value}%` }}
            ></div>
            <span className="text-xs text-gray-400">{data.day}</span>
          </div>
        ))}
      </div>
      
      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent pointer-events-none"></div>
    </div>
  )
}

export default PortfolioChart