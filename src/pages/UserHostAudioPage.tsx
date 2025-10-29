import React from 'react'
import FooterBar from '../components/FooterBar'

interface UserHostAudioPageProps {
  onNavigate?: (screen: string) => void
  onBack?: () => void
}

const UserHostAudioPage: React.FC<UserHostAudioPageProps> = ({ onNavigate }) => {
  const chatMessages = [
    { user: 'Roshni', level: 43, message: 'okay... Take Care...', translated: false },
    { user: 'Niklas', level: 21, message: 'да я уже в угол встал, на горох', translated: true, original: 'да я уже в угол встал, на горох', translation: "I'm already in the corner, on the peas." },
    { user: 'Twinkle', level: 7, message: 'enter the stream 😉', translated: false },
    { user: 'Danny', level: 0, message: 'Hello..', translated: false }
  ]

  return (
    <div
      className="w-full min-h-screen flex flex-col relative overflow-hidden"
      style={{
        maxWidth: '430px',
        
        background: '#000000',
        margin: '0 auto'
      }}
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="/background.png" 
          alt="Background" 
          className="w-full h-full object-cover"
        />
      </div>

      {/* Top Header Section */}
      <div className="absolute top-12 left-4 right-4 z-40">
        <div className="flex items-center justify-between">
          {/* Left Side - Host Info */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden bg-white">
              <img src="/Rectangle 22.png" alt="Wamiqa J" className="w-full h-full object-cover" />
            </div>
            <div>
              <p className="text-white text-sm font-semibold">Wamiqa J..</p>
              <p className="text-white/80 text-xs">ID: 7205215</p>
            </div>
            <button className="w-8 h-8 bg-pink-500 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-bold">+</span>
            </button>
          </div>

          {/* Center - Shield Badge */}
          <div className="w-8 h-10 bg-red-600 rounded-lg flex items-center justify-center">
            <span className="text-yellow-400 text-lg">🛡️</span>
          </div>

          {/* Right Side - Viewer Counts */}
          <div className="flex items-center gap-2">
            <div className="text-center">
              <div className="w-8 h-8 rounded-full overflow-hidden mb-1">
                <img src="/Rectangle 22.png" alt="Viewer" className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="text-center">
              <div className="w-8 h-8 rounded-full overflow-hidden mb-1">
                <img src="/Rectangle 22.png" alt="Viewer" className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="text-center">
              <div className="w-8 h-8 rounded-full overflow-hidden mb-1">
                <img src="/Rectangle 22.png" alt="Viewer" className="w-full h-full object-cover" />
              </div>
            </div>
            <span className="text-white text-sm">+98</span>
            <button 
              onClick={() => onNavigate?.('home')}
              className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center"
            >
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Earnings Display */}
        <div className="mt-3 flex justify-center">
          <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full px-6 py-2 flex items-center gap-2">
            <span className="text-white text-lg">🪙</span>
            <span className="text-white font-bold text-sm">100.10 k</span>
          </div>
        </div>

        {/* W Logo */}
        <div className="absolute top-8 right-0 w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
          <span className="text-white font-bold text-sm">W</span>
        </div>
      </div>

      {/* Main Audio Seats Section */}
      <div className="absolute top-40 left-4 right-4 z-30">
        {/* Main Host Seats */}
        <div className="flex items-center justify-center gap-8 mb-6">
          {/* Left Wamiqa Jain - Main Host */}
          <div className="text-center">
            <div className="w-24 h-24 rounded-full overflow-hidden border-4 bg-gradient-to-br from-green-300 via-orange-300 to-yellow-300 p-1">
              <img src="/Rectangle 22.png" alt="Wamiqa Jain" className="w-full h-full object-cover rounded-full" />
            </div>
            <p className="text-white text-xs mt-2">Wamiqa Jain</p>
          </div>

          {/* Audio Connection Line */}
          <div className="flex items-center">
            <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
              <span className="text-white text-lg">🎵</span>
            </div>
          </div>

          {/* Right Wamiqa Jain - Secondary */}
          <div className="text-center">
            <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-white bg-white p-1">
              <img src="/Rectangle 22.png" alt="Wamiqa Jain" className="w-full h-full object-cover rounded-full" />
            </div>
            <p className="text-white text-xs mt-2">Wamiqa Jain</p>
          </div>
        </div>

        {/* Participant Seats Grid */}
        <div className="grid grid-cols-4 gap-3 mb-4">
          {/* Row 1 */}
          <div className="text-center">
            <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-green-400 bg-gradient-to-br from-green-300 to-green-500 p-1">
              <img src="/Rectangle 22.png" alt="Meet Bros" className="w-full h-full object-cover rounded-full" />
              <div className="absolute bottom-0 right-0 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs">🎤</span>
              </div>
            </div>
            <p className="text-white text-xs mt-1">Meet Bros</p>
            <div className="flex items-center justify-center gap-1">
              <span className="text-yellow-400 text-xs">🪙</span>
              <span className="text-white text-xs">0</span>
            </div>
          </div>

          <div className="text-center">
            <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-yellow-400 bg-gradient-to-br from-yellow-300 to-orange-400 p-1">
              <img src="/Rectangle 22.png" alt="Anushka" className="w-full h-full object-cover rounded-full" />
              <div className="absolute bottom-0 right-0 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs">🎤</span>
              </div>
            </div>
            <p className="text-white text-xs mt-1">Anushka</p>
            <div className="flex items-center justify-center gap-1">
              <span className="text-yellow-400 text-xs">🪙</span>
              <span className="text-white text-xs">0</span>
            </div>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-gray-600 rounded-full flex items-center justify-center border-2 border-blue-400">
              <span className="text-white text-lg">🎤</span>
            </div>
            <p className="text-white text-xs mt-1">Seat No:-3</p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-gray-600 rounded-full flex items-center justify-center border-2 border-blue-500">
              <span className="text-white text-lg">🎤</span>
            </div>
            <p className="text-white text-xs mt-1">Seat No:-4</p>
          </div>

          {/* Row 2 */}
          <div className="text-center">
            <div className="w-16 h-16 bg-gray-600 rounded-full flex items-center justify-center border-2 border-gray-400">
              <span className="text-white text-lg">🎤</span>
            </div>
            <p className="text-white text-xs mt-1">Seat No:-5</p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center border-2 border-gray-600">
              <span className="text-white text-lg">🔒</span>
            </div>
            <p className="text-white text-xs mt-1">Seat No:-6</p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center border-2 border-gray-600">
              <span className="text-white text-lg">🔒</span>
            </div>
            <p className="text-white text-xs mt-1">Seat No:-7</p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center border-2 border-gray-600">
              <span className="text-white text-lg">🔒</span>
            </div>
            <p className="text-white text-xs mt-1">Seat No:-8</p>
          </div>
        </div>

        {/* Join Button */}
        <div className="flex justify-end">
          <button className="bg-purple-500/80 backdrop-blur rounded-xl px-4 py-2 flex items-center gap-2">
            <span className="text-white text-sm font-semibold">Alexander</span>
            <div className="w-px h-4 bg-white/50"></div>
            <span className="text-white text-sm">join</span>
          </button>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="absolute bottom-36 left-4 right-4 z-30 flex flex-col gap-2 max-h-48 overflow-y-auto">
        {chatMessages.map((msg, index) => (
          <div 
            key={index} 
            className={`${
              msg.translated ? 'bg-green-500/80' : 
              index === 0 ? 'bg-yellow-500/80' : 
              index === 2 ? 'bg-green-400/80' : 'bg-gray-600/80'
            } backdrop-blur rounded-xl px-3 py-2 flex items-start gap-2`}
          >
            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold text-white ${
              index === 0 ? 'bg-blue-500' : 
              index === 1 ? 'bg-purple-500' : 
              index === 2 ? 'bg-green-500' : 'bg-gray-500'
            }`}>
              LV {msg.level}
            </div>
            <div className="flex-1">
              {msg.translated ? (
                <>
                  <p className="text-white text-xs font-semibold">{msg.user} : {msg.original}</p>
                  <p className="text-white/80 text-xs mt-1">{msg.translation}</p>
                </>
              ) : (
                <p className="text-white text-xs font-semibold">{msg.user} : {msg.message}</p>
              )}
            </div>
            {msg.user === 'Niklas' && (
              <div className="w-4 h-4 bg-orange-400 rounded-full flex items-center justify-center">
                <span className="text-white text-xs">⭐</span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Bottom Input Bar */}
      <div className="absolute bottom-20 left-4 right-4 z-20">
        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder="Say Hi..."
            className="flex-1 bg-gray-800/80 backdrop-blur rounded-full px-4 py-3 text-white placeholder-white/70 text-sm focus:outline-none"
          />
          <button className="w-12 h-12 bg-white/20 backdrop-blur rounded-full flex items-center justify-center">
            <span className="text-2xl">😊</span>
          </button>
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between z-20">
        <button 
          onClick={() => onNavigate?.('gift')}
          className="w-12 h-12 bg-pink-500 rounded-full flex items-center justify-center"
        >
          <span className="text-2xl">🎁</span>
        </button>
        
        <button className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
          <span className="text-2xl">🎮</span>
        </button>
        
        <button className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
          <span className="text-2xl">⊞</span>
        </button>
        
        {/* Play Game Button */}
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 via-red-500 to-purple-600 rounded-full flex items-center justify-center mb-1">
            <span className="text-white text-2xl">🎰</span>
          </div>
          <p className="text-white text-xs">Play Game</p>
        </div>
      </div>

      {/* Footer Bar */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 z-50">
        <FooterBar onNavigate={onNavigate} />
      </div>
    </div>
  )
}

export default UserHostAudioPage
