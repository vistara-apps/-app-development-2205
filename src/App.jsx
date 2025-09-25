import React, { useState } from 'react'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import RightPanel from './components/RightPanel'

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <div className="flex h-screen overflow-hidden">
        {/* Mobile sidebar overlay */}
        {isSidebarOpen && (
          <div 
            className="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}
        
        {/* Sidebar */}
        <div className={`
          fixed lg:static inset-y-0 left-0 z-50 w-80 transform transition-transform duration-300 ease-in-out
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}>
          <Sidebar onClose={() => setIsSidebarOpen(false)} />
        </div>

        {/* Main content */}
        <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
          {/* Dashboard */}
          <div className="flex-1 overflow-y-auto">
            <Dashboard onMenuClick={() => setIsSidebarOpen(true)} />
          </div>

          {/* Right panel - hidden on mobile/tablet */}
          <div className="hidden xl:block w-80 border-l border-gray-800">
            <RightPanel />
          </div>
        </div>
      </div>
    </div>
  )
}

export default App