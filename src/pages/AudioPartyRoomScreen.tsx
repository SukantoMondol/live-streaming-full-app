import React, { useState } from 'react'

interface AudioPartyRoomScreenProps {
  onNavigate?: (screen: string) => void
  onBack?: () => void
}

const AudioPartyRoomScreen: React.FC<AudioPartyRoomScreenProps> = ({ onNavigate }) => {
  const [showPKBattle, setShowPKBattle] = useState(false)

  const participants = [
    { id: 1, name: 'Rajesh Kumar', isHost: true, userId: 1001 },
    { id: 2, name: 'Priya Singh', isHost: false, userId: 1002 },
    { id: 3, name: 'Amit Kumar', isAdmin: true, userId: 1003 },
    { id: 4, name: 'Sneha Patel', isHost: false, userId: 1004 },
    { id: 5, name: 'Rohit Sharma', isHost: false, userId: 1005 },
    { id: 6, name: 'Anjali Verma', isHost: false, userId: 1006 }
  ]

  return (
    <div
      className="w-full min-h-screen flex flex-col relative overflow-hidden"
      style={{
        maxWidth: '430px',
        
        background: 'linear-gradient(135deg, #1a4d5c 0%, #4a2c5a 50%, #d45a5a 100%)',
        margin: '0 auto'
      }}
    >
      {/* Abstract Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/30 to-blue-900/30">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(147, 51, 234, 0.3) 0%, transparent 50%)'
        }}></div>
      </div>

      {/* Top Header */}
      <div className="absolute top-8 left-0 right-0 px-6 z-20">
        <div className="flex items-center justify-between">
          <button 
            onClick={() => onNavigate?.('home')}
            className="w-10 h-10 bg-white/20 backdrop-blur rounded-full flex items-center justify-center"
          >
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div className="text-center">
            <h2 className="text-white font-bold text-lg">Womigo Join</h2>
            <p className="text-white/70 text-sm">2.5M Listeners</p>
          </div>
          <button 
            onClick={() => onNavigate?.('home')}
            className="w-10 h-10 bg-white/20 backdrop-blur rounded-full flex items-center justify-center"
          >
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      {/* PK Battle Overlay */}
      {showPKBattle && (
        <div className="absolute inset-0 flex items-center justify-center z-30">
          <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-3xl p-8 mx-4 shadow-2xl">
            <h2 className="text-white text-2xl font-bold mb-6 text-center">PK Battle</h2>
            <div className="flex items-center gap-6 mb-6">
              {/* Left Host */}
              <div className="flex flex-col items-center">
                <div className="w-24 h-24 rounded-full border-4 border-red-500 overflow-hidden mb-2">
                  <img src="/Rectangle 22.png" alt="Host 1" className="w-full h-full object-cover" />
                </div>
                <p className="text-white font-semibold">Host 1</p>
                <p className="text-white/70 text-xs">ID: 1001</p>
              </div>

              <div className="text-4xl font-bold text-white">VS</div>

              {/* Right Host */}
              <div className="flex flex-col items-center">
                <div className="w-24 h-24 rounded-full border-4 border-blue-500 overflow-hidden mb-2">
                  <img src="/Rectangle 4562.png" alt="Host 2" className="w-full h-full object-cover" />
                </div>
                <p className="text-white font-semibold">Host 2</p>
                <p className="text-white/70 text-xs">ID: 1002</p>
              </div>
            </div>
            
            <div className="text-center text-white mb-4">
              <p className="text-3xl font-bold">2:45</p>
              <p className="text-white/70">Time Remaining</p>
            </div>

            <button 
              onClick={() => setShowPKBattle(false)}
              className="w-full bg-white text-purple-600 rounded-xl py-3 font-semibold"
            >
              Join Battle
            </button>
          </div>
        </div>
      )}

      {/* Participants Grid */}
      <div className="absolute inset-0 flex items-center justify-center z-10 px-6">
        <div className="grid grid-cols-3 gap-6 w-full">
          {participants.map((participant) => (
            <div key={participant.id} className="flex flex-col items-center">
              <div className={`w-24 h-24 rounded-full overflow-hidden mb-2 border-4 ${
                participant.isHost ? 'border-yellow-500' : participant.isAdmin ? 'border-purple-500' : 'border-white/30'
              }`}>
                <img 
                  src={`/Rectangle ${22 + (participant.id % 4)}.png`} 
                  alt={participant.name} 
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-white font-semibold text-sm text-center">{participant.name}</p>
              {participant.isHost && (
                <div className="bg-yellow-500 text-gray-800 px-2 py-1 rounded-lg text-xs font-semibold mt-1">
                  Host
                </div>
              )}
              {participant.isAdmin && (
                <div className="bg-purple-500 text-white px-2 py-1 rounded-lg text-xs font-semibold mt-1">
                  Admin
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="absolute bottom-0 left-0 right-0 px-6 pb-20 z-20">
        <div className="flex items-center gap-2">
          <div className="flex-1 bg-white/20 backdrop-blur rounded-full px-4 py-3 flex items-center gap-2">
            <input
              type="text"
              placeholder="Type a message..."
              className="flex-1 bg-transparent text-white placeholder-white/70 text-sm focus:outline-none"
            />
          </div>
          <button className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
            <span className="text-2xl">🎁</span>
          </button>
          <button className="w-12 h-12 bg-white/20 backdrop-blur rounded-full flex items-center justify-center">
            <span className="text-2xl">😊</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default AudioPartyRoomScreen

