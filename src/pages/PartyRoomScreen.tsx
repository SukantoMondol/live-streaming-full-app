import React, { useState } from 'react'
import FooterBar from '../components/FooterBar'
import Header from '../components/Header'

interface PartyRoomScreenProps {
  onNavigate?: (screen: string) => void
  onBack?: () => void
}

const PartyRoomScreen: React.FC<PartyRoomScreenProps> = ({ onNavigate, onBack }) => {
  const [_activeMainTab, setActiveMainTab] = useState('Party Room')
  const [_activeSubTab, setActiveSubTab] = useState('Popular')

  const audioRooms = [
    { name: 'Rajesh Kumar', title: 'Title', points: 10, gradient: 'from-red-500 to-pink-300', userId: 1001 },
    { name: 'Rajesh Kumar', title: 'Title', points: 10, gradient: 'from-green-500 to-green-300', userId: 1002 },
    { name: 'Rajesh Kumar', title: 'Title', points: 10, gradient: 'from-orange-500 to-peach-300', userId: 1003 },
    { name: 'Rajesh Kumar', title: 'Title', points: 10, gradient: 'from-pink-500 to-purple-300', userId: 1004 },
    { name: 'Rajesh Kumar', title: 'Title', points: 10, gradient: 'from-red-500 to-orange-300', userId: 1005 },
    { name: 'Rajesh Kumar', title: 'Title', points: 10, gradient: 'from-blue-400 to-purple-300', userId: 1006 }
  ]

  return (
    <div
      className="w-full min-h-screen flex flex-col relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #1a4d5c 0%, #4a2c5a 50%, #d45a5a 100%)'
      }}
    >
      {/* Header */}
      <Header onNavigate={onNavigate} onBack={onBack} />
      
      <div className="px-6 pb-4">

        {/* Main Navigation Tabs */}
        <div className="flex gap-2 mb-4">
          {['New', 'Explore', 'Party Room', 'Multi', 'PK'].map((tab) => (
            <button
              key={tab}
              onClick={() => {
                setActiveMainTab(tab)
                if (tab === 'Multi') {
                  onNavigate?.('multi')
                } else if (tab === 'PK') {
                  onNavigate?.('pk')
                }
              }}
              className={`px-3 py-1 rounded-lg text-sm font-medium ${
                tab === 'Party Room'
                  ? 'bg-green-100 text-green-700 border-2 border-green-400'
                  : 'bg-white/30 text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Sub Navigation Tabs */}
        <div className="flex gap-2 mb-6">
          {['Global', 'Popular', 'Friend'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveSubTab(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-medium ${
                tab === 'Popular'
                  ? 'bg-gradient-to-r from-green-400 to-orange-500 text-white'
                  : 'bg-white/10 text-white/70'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-6 pb-32 overflow-y-auto">
        <div className="space-y-4">
          {audioRooms.map((room, index) => (
            <div
              key={index}
              className={`bg-gradient-to-br ${room.gradient} rounded-2xl p-4 flex items-center gap-4 shadow-lg`}
            >
              {/* Profile Picture */}
              <div className="w-16 h-16 rounded-full overflow-hidden bg-white/20 flex-shrink-0">
                <img
                  src={`/Rectangle 22.png`}
                  alt={room.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Room Details */}
              <div className="flex-1">
                <p className="text-gray-800 font-bold text-sm">{room.name}</p>
                <p className="text-gray-600 text-xs">{room.title}</p>
                <p className="text-gray-500 text-xs mt-1">ID: {room.userId}</p>
              </div>

              {/* Points Icon */}
              <div className="flex items-center gap-1">
                <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                  <span className="text-white text-xs font-bold">✓</span>
                </div>
                <span className="text-gray-800 font-bold text-sm">{room.points}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating Live Button */}
      <button className="absolute bottom-24 right-6 w-16 h-16 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex flex-col items-center justify-center shadow-xl z-50">
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
        <span className="text-white text-xs font-semibold">Live</span>
      </button>

      {/* Footer */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2">
        <FooterBar onNavigate={onNavigate} />
      </div>
    </div>
  )
}

export default PartyRoomScreen
