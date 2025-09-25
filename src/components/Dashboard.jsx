import React from 'react'
import { 
  Menu,
  Search,
  Bell,
  Plus,
  TrendingUp,
  ArrowUpRight,
  ArrowDownLeft,
  MoreHorizontal
} from 'lucide-react'
import PortfolioChart from './PortfolioChart'

const Dashboard = ({ onMenuClick }) => {
  const portfolioData = [
    { name: 'AAPL', value: 12450, change: '+2.4%', changePositive: true },
    { name: 'TSLA', value: 8920, change: '-1.2%', changePositive: false },
    { name: 'MSFT', value: 15680, change: '+3.1%', changePositive: true },
    { name: 'GOOGL', value: 11240, change: '+0.8%', changePositive: true },
  ]

  const recentActivity = [
    {
      id: 1,
      type: 'buy',
      asset: 'Bitcoin',
      amount: '$2,450.00',
      shares: '0.05 BTC',
      time: '2 hours ago',
      icon: ArrowUpRight,
      iconBg: 'bg-green-500'
    },
    {
      id: 2,
      type: 'sell',
      asset: 'Ethereum',
      amount: '$1,890.00',
      shares: '1.2 ETH',
      time: '5 hours ago',
      icon: ArrowDownLeft,
      iconBg: 'bg-red-500'
    },
    {
      id: 3,
      type: 'buy',
      asset: 'Apple Inc.',
      amount: '$850.00',
      shares: '5 shares',
      time: '1 day ago',
      icon: ArrowUpRight,
      iconBg: 'bg-green-500'
    },
  ]

  return (
    <div className="h-full bg-gray-950 p-4 lg:p-6 overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-4">
          <button 
            onClick={onMenuClick}
            className="lg:hidden p-2 hover:bg-gray-800 rounded-lg"
          >
            <Menu className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold">Portfolio</h1>
            <p className="text-gray-400">Track your investments</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="hidden sm:flex items-center bg-gray-800 rounded-xl px-4 py-2">
            <Search className="w-5 h-5 text-gray-400 mr-3" />
            <input 
              type="text" 
              placeholder="Search assets..."
              className="bg-transparent outline-none text-white placeholder-gray-400 w-full"
            />
          </div>
          <button className="p-2 hover:bg-gray-800 rounded-lg relative">
            <Bell className="w-6 h-6" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-primary-500 rounded-full"></div>
          </button>
        </div>
      </div>

      {/* Portfolio Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Total Balance Card */}
        <div className="lg:col-span-2 bg-gradient-to-br from-primary-600 to-primary-800 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-primary-100 text-sm">Total Balance</p>
              <h2 className="text-3xl lg:text-4xl font-bold">$74,692.43</h2>
            </div>
            <div className="text-right">
              <p className="text-primary-100 text-sm">24h Change</p>
              <p className="text-lg font-semibold text-green-300">+$1,247.89 (+1.7%)</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-6">
            <button className="bg-white bg-opacity-20 hover:bg-opacity-30 px-6 py-3 rounded-xl font-medium transition-colors flex items-center space-x-2">
              <Plus className="w-5 h-5" />
              <span>Add Funds</span>
            </button>
            <button className="bg-transparent border border-white border-opacity-30 hover:border-opacity-50 px-6 py-3 rounded-xl font-medium transition-colors">
              Withdraw
            </button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="space-y-4">
          <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
            <div className="flex items-center justify-between mb-2">
              <p className="text-gray-400 text-sm">Monthly Profit</p>
              <TrendingUp className="w-5 h-5 text-green-400" />
            </div>
            <p className="text-2xl font-bold text-white">$3,247.89</p>
            <p className="text-green-400 text-sm">+12.4% from last month</p>
          </div>
          
          <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
            <div className="flex items-center justify-between mb-2">
              <p className="text-gray-400 text-sm">Active Positions</p>
              <div className="w-5 h-5 bg-primary-500 rounded-full"></div>
            </div>
            <p className="text-2xl font-bold text-white">12</p>
            <p className="text-gray-400 text-sm">Across 4 markets</p>
          </div>
        </div>
      </div>

      {/* Charts and Holdings */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Portfolio Chart */}
        <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold">Portfolio Performance</h3>
            <div className="flex space-x-2">
              <button className="px-3 py-1 bg-primary-600 text-white rounded-lg text-sm">7D</button>
              <button className="px-3 py-1 text-gray-400 hover:text-white rounded-lg text-sm">1M</button>
              <button className="px-3 py-1 text-gray-400 hover:text-white rounded-lg text-sm">1Y</button>
            </div>
          </div>
          <PortfolioChart />
        </div>

        {/* Top Holdings */}
        <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold">Top Holdings</h3>
            <button className="text-primary-400 hover:text-primary-300 text-sm">View All</button>
          </div>
          
          <div className="space-y-4">
            {portfolioData.map((item, index) => (
              <div key={index} className="flex items-center justify-between p-3 hover:bg-gray-800 rounded-xl transition-colors">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold text-sm">{item.name[0]}</span>
                  </div>
                  <div>
                    <p className="font-medium text-white">{item.name}</p>
                    <p className="text-gray-400 text-sm">${item.value.toLocaleString()}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-semibold ${item.changePositive ? 'text-green-400' : 'text-red-400'}`}>
                    {item.change}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold">Recent Activity</h3>
          <button>
            <MoreHorizontal className="w-5 h-5 text-gray-400 hover:text-white" />
          </button>
        </div>
        
        <div className="space-y-4">
          {recentActivity.map((activity) => {
            const Icon = activity.icon
            return (
              <div key={activity.id} className="flex items-center justify-between p-4 hover:bg-gray-800 rounded-xl transition-colors">
                <div className="flex items-center space-x-4">
                  <div className={`w-10 h-10 ${activity.iconBg} rounded-full flex items-center justify-center`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-white">{activity.type === 'buy' ? 'Bought' : 'Sold'} {activity.asset}</p>
                    <p className="text-gray-400 text-sm">{activity.shares} • {activity.time}</p>
                  </div>
                </div>
                <p className="font-semibold text-white">{activity.amount}</p>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default Dashboard