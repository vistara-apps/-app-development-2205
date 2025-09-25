import React from 'react'
import { 
  TrendingUp,
  TrendingDown,
  DollarSign,
  Calendar,
  Clock,
  MoreVertical
} from 'lucide-react'

const RightPanel = () => {
  const marketData = [
    { symbol: 'BTC', name: 'Bitcoin', price: '$42,150.00', change: '+2.4%', positive: true },
    { symbol: 'ETH', name: 'Ethereum', price: '$3,240.00', change: '-1.2%', positive: false },
    { symbol: 'ADA', name: 'Cardano', price: '$0.52', change: '+5.8%', positive: true },
    { symbol: 'SOL', name: 'Solana', price: '$98.45', change: '+3.1%', positive: true },
  ]

  const upcomingEvents = [
    {
      id: 1,
      title: 'Dividend Payment',
      company: 'Apple Inc.',
      date: 'Dec 15, 2024',
      amount: '$125.50',
      type: 'dividend'
    },
    {
      id: 2,
      title: 'Earnings Report',
      company: 'Tesla Inc.',
      date: 'Dec 18, 2024',
      type: 'earnings'
    },
    {
      id: 3,
      title: 'Stock Split',
      company: 'Microsoft',
      date: 'Dec 22, 2024',
      type: 'split'
    },
  ]

  const quickStats = [
    { label: 'Day P&L', value: '+$247.89', positive: true },
    { label: 'Week P&L', value: '+$1,456.32', positive: true },
    { label: 'Month P&L', value: '-$234.12', positive: false },
  ]

  return (
    <div className="h-full bg-gray-900 p-6 overflow-y-auto">
      {/* Market Overview */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Market Overview</h3>
          <button className="text-gray-400 hover:text-white">
            <MoreVertical className="w-5 h-5" />
          </button>
        </div>
        
        <div className="space-y-3">
          {marketData.map((item, index) => (
            <div key={index} className="bg-gray-800 rounded-xl p-4 hover:bg-gray-750 transition-colors">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold text-xs">{item.symbol[0]}</span>
                  </div>
                  <div>
                    <p className="font-medium text-white text-sm">{item.symbol}</p>
                    <p className="text-gray-400 text-xs">{item.name}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-white font-medium text-sm">{item.price}</p>
                  <p className={`text-xs font-semibold ${item.positive ? 'text-green-400' : 'text-red-400'}`}>
                    {item.change}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold mb-4">Quick Stats</h3>
        <div className="space-y-3">
          {quickStats.map((stat, index) => (
            <div key={index} className="bg-gray-800 rounded-xl p-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-400 text-sm">{stat.label}</span>
                <span className={`font-semibold ${stat.positive ? 'text-green-400' : 'text-red-400'}`}>
                  {stat.value}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Upcoming Events */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Upcoming Events</h3>
          <Calendar className="w-5 h-5 text-gray-400" />
        </div>
        
        <div className="space-y-3">
          {upcomingEvents.map((event) => (
            <div key={event.id} className="bg-gray-800 rounded-xl p-4 hover:bg-gray-750 transition-colors">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="font-medium text-white text-sm mb-1">{event.title}</p>
                  <p className="text-gray-400 text-xs mb-2">{event.company}</p>
                  <div className="flex items-center space-x-2">
                    <Clock className="w-3 h-3 text-gray-500" />
                    <span className="text-gray-500 text-xs">{event.date}</span>
                  </div>
                </div>
                {event.amount && (
                  <div className="text-right">
                    <p className="text-green-400 font-semibold text-sm">{event.amount}</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Performance Metrics */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Performance</h3>
        <div className="bg-gray-800 rounded-xl p-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-400 text-sm">Total Return</span>
              <span className="text-green-400 font-semibold">+18.7%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400 text-sm">Sharpe Ratio</span>
              <span className="text-white font-semibold">1.42</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400 text-sm">Max Drawdown</span>
              <span className="text-red-400 font-semibold">-8.3%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400 text-sm">Win Rate</span>
              <span className="text-white font-semibold">68%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RightPanel