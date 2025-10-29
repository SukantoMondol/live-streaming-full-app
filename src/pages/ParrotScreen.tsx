import React, { useState } from 'react'
import FooterBar from '../components/FooterBar'

interface ParrotScreenProps {
  onNavigate?: (screen: string) => void
  onBack?: () => void
}

const ParrotScreen: React.FC<ParrotScreenProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState('Popular')

  const tabs = ['Popular', 'New', 'Friends']

  const users = [
    { id: 1, name: 'Rupesh Kumar', status: 'Live', bgColor: 'bg-red-500', avatar: '/Rectangle 22.png' },
    { id: 2, name: 'Priya Sharma', status: 'Live', bgColor: 'bg-green-500', avatar: '/Rectangle 22.png' },
    { id: 3, name: 'Amit Singh', status: 'Live', bgColor: 'bg-orange-500', avatar: '/Rectangle 22.png' },
    { id: 4, name: 'Sneha Patel', status: 'Live', bgColor: 'bg-pink-500', avatar: '/Rectangle 22.png' },
    { id: 5, name: 'Rajesh Kumar', status: 'Live', bgColor: 'bg-red-700', avatar: '/Rectangle 22.png' },
    { id: 6, name: 'Anita Verma', status: 'Live', bgColor: 'bg-cyan-500', avatar: '/Rectangle 22.png' }
  ]

  return (
    <div
      className="w-full min-h-screen flex flex-col relative overflow-hidden"
      style={{
        maxWidth: '430px',
        
        background: 'linear-gradient(135deg, #8B5CF6 0%, #A855F7 50%, #C084FC 100%)',
        margin: '0 auto'
      }}
    >
      {/* Header */}
      <div className="absolute top-12 left-4 right-4 z-40">
        <div className="flex items-center justify-between mb-4">
          {/* App Title/Logo */}
          <div className="bg-white/20 backdrop-blur-sm rounded-xl px-4 py-2">
            <h1 className="text-white text-lg font-bold">Live Streams</h1>
          </div>

          {/* Language/Flag Icons */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
              <span className="text-white text-sm">🇺🇸</span>
            </div>
            <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
              <span className="text-white text-sm">🌍</span>
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-3">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeTab === tab
                  ? 'bg-green-500 text-white border-2 border-green-400'
                  : 'bg-white/20 backdrop-blur-sm text-white/80'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content - User List */}
      <div className="absolute top-32 left-4 right-4 bottom-20 z-30 overflow-y-auto">
        <div className="space-y-3">
          {users.map((user) => (
            <div
              key={user.id}
              className={`${user.bgColor} rounded-2xl p-4 flex items-center relative overflow-hidden`}
              style={{
                backdropFilter: 'blur(10px)',
                boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
              }}
            >
              {/* Profile Picture */}
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white/30 mr-4">
                <img 
                  src={user.avatar} 
                  alt={user.name} 
                  className="w-full h-full object-cover"
                />
              </div>

              {/* User Info */}
              <div className="flex-1">
                <h3 className="text-white text-lg font-semibold">{user.name}</h3>
                <p className="text-white/80 text-sm">{user.status}</p>
              </div>

              {/* Live Status Indicator */}
              <div className="absolute bottom-3 right-3 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-full"></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating Action Buttons */}
      <div className="absolute right-4 top-1/2 transform -translate-y-1/2 z-40 flex flex-col gap-4">
        {/* Live Button */}
        <div className="text-center">
          <button 
            onClick={() => onNavigate?.('live-setup')}
            className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center shadow-lg"
          >
            <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z"></path>
            </svg>
          </button>
          <p className="text-white text-xs mt-1 font-medium">Live</p>
        </div>

        {/* Multi Live Button */}
        <div className="text-center">
          <button className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center shadow-lg">
            <svg className="w-8 h-8 text-purple-200" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z"></path>
            </svg>
          </button>
          <p className="text-white text-xs mt-1 font-medium">Multi Live</p>
        </div>

        {/* Party Room Button */}
        <div className="text-center">
          <button className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
            <span className="text-white text-2xl">🎉</span>
          </button>
          <p className="text-white text-xs mt-1 font-medium">Party Room</p>
        </div>
      </div>

      {/* Footer Bar */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 z-50">
        <FooterBar onNavigate={onNavigate} />
      </div>
    </div>
  )
}

export default ParrotScreen
