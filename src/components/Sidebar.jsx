import React from 'react'
import { 
  Home, 
  TrendingUp, 
  Wallet, 
  CreditCard, 
  Settings, 
  User,
  ArrowUpRight,
  ArrowDownLeft,
  X
} from 'lucide-react'

const Sidebar = ({ onClose }) => {
  const menuItems = [
    { icon: Home, label: 'Dashboard', active: true },
    { icon: TrendingUp, label: 'Analytics' },
    { icon: Wallet, label: 'Wallet' },
    { icon: CreditCard, label: 'Cards' },
    { icon: Settings, label: 'Settings' },
  ]

  const transactions = [
    {
      id: 1,
      type: 'income',
      description: 'Salary Payment',
      amount: '+$3,200.00',
      time: '2 hours ago',
      icon: ArrowUpRight,
      iconColor: 'text-green-400'
    },
    {
      id: 2,
      type: 'expense',
      description: 'Grocery Shopping',
      amount: '-$156.30',
      time: '4 hours ago',
      icon: ArrowDownLeft,
      iconColor: 'text-red-400'
    },
    {
      id: 3,
      type: 'income',
      description: 'Freelance Project',
      amount: '+$850.00',
      time: '1 day ago',
      icon: ArrowUpRight,
      iconColor: 'text-green-400'
    },
    {
      id: 4,
      type: 'expense',
      description: 'Netflix Subscription',
      amount: '-$15.99',
      time: '2 days ago',
      icon: ArrowDownLeft,
      iconColor: 'text-red-400'
    },
  ]

  return (
    <div className="h-full bg-gray-900 border-r border-gray-800 flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-gray-800">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold">FinanceApp</h1>
          </div>
          <button 
            onClick={onClose}
            className="lg:hidden p-2 hover:bg-gray-800 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* User Profile */}
      <div className="p-6 border-b border-gray-800">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center">
            <User className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="font-medium">John Doe</p>
            <p className="text-sm text-gray-400">Premium Member</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="p-4">
        <nav className="space-y-2">
          {menuItems.map((item, index) => {
            const Icon = item.icon
            return (
              <button
                key={index}
                className={`
                  w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors
                  ${item.active 
                    ? 'bg-primary-600 text-white' 
                    : 'text-gray-400 hover:text-white hover:bg-gray-800'
                  }
                `}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            )
          })}
        </nav>
      </div>

      {/* Recent Transactions */}
      <div className="flex-1 p-4 overflow-y-auto">
        <h3 className="text-sm font-semibold text-gray-400 mb-4 uppercase tracking-wider">
          Recent Transactions
        </h3>
        <div className="space-y-3">
          {transactions.map((transaction) => {
            const Icon = transaction.icon
            return (
              <div 
                key={transaction.id}
                className="p-3 bg-gray-800 rounded-xl hover:bg-gray-750 transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-8 h-8 rounded-lg bg-gray-700 flex items-center justify-center ${transaction.iconColor}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">{transaction.description}</p>
                      <p className="text-xs text-gray-400">{transaction.time}</p>
                    </div>
                  </div>
                  <p className={`text-sm font-semibold ${
                    transaction.type === 'income' ? 'text-green-400' : 'text-red-400'
                  }`}>
                    {transaction.amount}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default Sidebar