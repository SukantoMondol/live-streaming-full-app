import React, { useState } from 'react'
import FooterBar from '../components/FooterBar'

interface UserLiveScreenProps {
  onNavigate?: (screen: string) => void
  onBack?: () => void
}

const UserLiveScreen: React.FC<UserLiveScreenProps> = ({ onNavigate }) => {
  const [showGiftPanel, setShowGiftPanel] = useState(false)
  const [_showShareOptions, _setShowShareOptions] = useState(false)

  const chatMessages = [
    { user: 'Roshni', level: 43, message: 'okay... Take Care...', translated: false },
    { user: 'Niklas', level: 21, message: 'да я уже в угол встал, на горох', translated: true, original: 'да я уже в угол встал, на горох', translation: "I'm already in the corner, on the peas." },
    { user: 'Twinkle', level: 4, message: 'enter the stream 😉', translated: false },
    { user: 'Danny', level: 1, message: 'Hello..', translated: false }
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
      {/* Background Video/Image */}
      <div className="absolute inset-0">
        <img 
          src="/user.jpg" 
          alt="Live Stream" 
          className="w-full h-full object-cover"
        />
      </div>

      {/* Streamer Info Bar */}
      <div className="absolute top-10 left-4 right-4 z-40">
        <div className="bg-white/30 backdrop-blur-lg rounded-2xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3 flex-1">
            {/* Profile Picture */}
            <div className="w-12 h-12 rounded-full border-2 border-red-500 overflow-hidden bg-white">
              <img src="/Rectangle 22.png" alt="Wamiqa J" className="w-full h-full object-cover" />
            </div>
            
            <div className="flex-1">
              <p className="text-white font-bold text-sm">Wamiqa J..</p>
              <p className="text-white/80 text-xs">ID: 7205215</p>
            </div>

            {/* Follow Button */}
            <button className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </button>

            {/* Rank Badge */}
            <div className="w-10 h-12 bg-red-600 rounded-lg flex items-center justify-center">
              <span className="text-yellow-400 text-xl">👑</span>
            </div>
          </div>
        </div>

        {/* Earnings Bar */}
        <div className="mt-2 bg-white/30 backdrop-blur-lg rounded-xl px-4 py-2 flex items-center gap-2">
          <span className="text-yellow-400 text-lg">🪙</span>
          <span className="text-white font-semibold">100.10 k</span>
        </div>

        {/* Viewers */}
        <div className="mt-2 flex items-center gap-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="w-8 h-8 rounded-full border-2 border-white overflow-hidden">
              <img src={`/Rectangle 22.png`} alt={`Viewer ${i}`} className="w-full h-full object-cover" />
            </div>
          ))}
          <span className="text-white text-xs font-semibold ml-2">+98</span>
        </div>
      </div>

      {/* Exit Button */}
      <button 
        onClick={() => onNavigate?.('home')}
        className="absolute top-16 right-4 w-10 h-10 bg-red-600 rounded-full flex items-center justify-center z-50"
      >
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      {/* Gift Notifications */}
      <div className="absolute bottom-48 left-4 bg-purple-500/80 backdrop-blur rounded-xl px-3 py-2 flex items-center gap-2">
        <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-white">
          <img src="/Rectangle 22.png" alt="David" className="w-full h-full object-cover" />
        </div>
        <div>
          <p className="text-white text-xs font-semibold">David Son</p>
          <p className="text-white/80 text-xs">Crystal Diamond</p>
        </div>
        <span className="text-2xl">💎</span>
        <span className="text-white text-sm">x1</span>
      </div>

      {/* Room Entry Messages */}
      <div className="absolute bottom-64 right-4 bg-gradient-to-r from-orange-400 to-yellow-400 rounded-xl px-3 py-2 flex items-center gap-2">
        <div className="w-6 h-6 rounded-full overflow-hidden">
          <img src="/Rectangle 22.png" alt="Alex" className="w-full h-full object-cover" />
        </div>
        <p className="text-white text-xs font-semibold">Alex : entered the room</p>
      </div>

      {/* Join Button */}
      <div className="absolute bottom-80 right-4 bg-purple-500/80 backdrop-blur rounded-xl px-3 py-2 flex items-center justify-between gap-3">
        <p className="text-white text-xs font-semibold">Alexander</p>
        <div className="w-px h-4 bg-white/50"></div>
        <p className="text-white text-xs">join</p>
      </div>

      {/* Welcome Message */}
      <div className="absolute top-32 left-4 bg-gray-800/80 backdrop-blur rounded-xl px-4 py-3 max-w-xs">
        <p className="text-white text-xs">
          Welcome to the party room. We monitor every LIVE Party to keep the community safe and healthy. Behaviors of bullies, harasses, or intimidates will be reported or banned from use.
        </p>
      </div>

      {/* Chat Messages */}
      <div className="absolute bottom-36 left-4 right-4 flex flex-col gap-2 max-h-48 overflow-y-auto">
        {chatMessages.map((msg, index) => (
          <div 
            key={index} 
            className={`${
              msg.translated ? 'bg-green-500/80' : 'bg-white/30'
            } backdrop-blur rounded-xl px-3 py-2 flex items-start gap-2`}
          >
            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold text-white ${
              index === 0 ? 'bg-blue-500' : index === 1 ? 'bg-purple-500' : 'bg-blue-400'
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
            {msg.user === 'Roshni' && (
              <button className="bg-white/20 rounded px-2 py-1">
                <span className="text-white text-xs">T</span>
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Bottom Input Bar */}
      <div className="absolute bottom-0 left-0 right-0 px-6 pb-20 z-20">
        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder="Say Hi..."
            className="flex-1 bg-white/30 backdrop-blur rounded-full px-4 py-3 text-white placeholder-white/70 text-sm focus:outline-none"
          />
          <button className="w-12 h-12 bg-white/20 backdrop-blur rounded-full flex items-center justify-center">
            <span className="text-2xl">😊</span>
          </button>
          <button 
            onClick={() => onNavigate?.('gift')}
            className="w-12 h-12 bg-gradient-to-br from-pink-400 to-blue-400 rounded-full flex items-center justify-center"
          >
            <span className="text-2xl">🎁</span>
          </button>
          <button 
            onClick={() => onNavigate?.('host-profile')}
            className="w-12 h-12 bg-white/20 backdrop-blur rounded-full flex items-center justify-center"
          >
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" />
            </svg>
          </button>
          <button className="w-12 h-12 bg-white/20 backdrop-blur rounded-full flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Gift Panel */}
      {showGiftPanel && (
        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm flex items-end z-50" onClick={() => setShowGiftPanel(false)}>
          <div className="w-full bg-gradient-to-br from-gray-900 to-gray-800 rounded-t-3xl p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-white text-xl font-semibold">Send a Gift</h2>
              <button onClick={() => setShowGiftPanel(false)} className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            {/* Gift Grid */}
            <div className="grid grid-cols-4 gap-3 mb-6">
              {['🌹', '💎', '👑', '🚗', '⚡', '🎉', '🔥', '💰'].map((gift, index) => (
                <button
                  key={index}
                  className="bg-white/10 rounded-xl p-3 text-center hover:bg-white/20 transition-colors"
                >
                  <span className="text-4xl mb-2 block">{gift}</span>
                  <p className="text-white/70 text-xs">{index * 10}</p>
                </button>
              ))}
            </div>

            <div className="flex gap-3">
              <button className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl py-3 text-white font-semibold">
                Send
              </button>
              <button className="flex-1 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl py-3 text-white font-semibold">
                Recharge
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer Bar */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 z-50">
        <FooterBar onNavigate={onNavigate} />
      </div>
    </div>
  )
}

export default UserLiveScreen
