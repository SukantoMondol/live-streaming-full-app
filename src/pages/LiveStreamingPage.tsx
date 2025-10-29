import React, { useState } from 'react'
import FooterBar from '../components/FooterBar'

interface LiveStreamingPageProps {
  onNavigate?: (screen: string) => void
  onBack?: () => void
}

const LiveStreamingPage: React.FC<LiveStreamingPageProps> = ({ onNavigate }) => {
  const [message, setMessage] = useState('')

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
          src="/proton.png" 
          alt="Background" 
          className="w-full h-full object-cover"
        />
      </div>

      {/* Host Information Bar */}
      <div className="absolute top-12 left-4 z-40">
        <div className="bg-green-400/80 backdrop-blur-sm rounded-xl px-4 py-3 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-green-500">
            <img src="/Rectangle 22.png" alt="Wamiqa J" className="w-full h-full object-cover" />
          </div>
          <div>
            <p className="text-white text-sm font-semibold">Wamiqa J..</p>
            <p className="text-white/80 text-xs">ID: 7205215</p>
          </div>
        </div>
      </div>

      {/* Action/Information Buttons */}
      <div className="absolute top-20 left-4 z-40 flex gap-3">
        <div className="bg-green-500/80 backdrop-blur-sm rounded-xl px-4 py-2 flex items-center gap-2">
          <span className="text-yellow-400 text-lg">$</span>
          <span className="text-white text-sm font-semibold">50k</span>
        </div>
        <div className="bg-purple-600/80 backdrop-blur-sm rounded-xl px-4 py-2">
          <span className="text-white text-sm font-semibold">00/00/00</span>
        </div>
      </div>

      {/* Viewer Information / Action Buttons */}
      <div className="absolute top-12 right-4 z-40">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-full overflow-hidden border border-white">
            <img src="/Rectangle 22.png" alt="Viewer" className="w-full h-full object-cover" />
          </div>
          <div className="w-8 h-8 rounded-full overflow-hidden border border-white">
            <img src="/Rectangle 22.png" alt="Viewer" className="w-full h-full object-cover" />
          </div>
          <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center border border-white">
            <span className="text-white text-xs">+98</span>
          </div>
        </div>
        
        <div className="flex flex-col gap-2">
          <button 
            onClick={() => onNavigate?.('home')}
            className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center"
          >
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <button className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-sm">W</span>
          </button>
        </div>
      </div>

      {/* Main Overlay Panel */}
      <div className="absolute top-32 left-4 right-4 z-40">
        <div 
          className="rounded-2xl p-4"
          style={{
            background: 'linear-gradient(135deg, rgba(34, 197, 94, 0.3) 0%, rgba(251, 146, 60, 0.3) 100%)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
          }}
        >
          {/* Top Row */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs">💎</span>
              </div>
              <span className="text-white text-sm font-semibold">Level 1</span>
            </div>
            
            <div className="text-center">
              <span className="text-white text-sm font-semibold">0/60 Min</span>
            </div>
            
            <div className="flex items-center gap-2">
              <span className="text-yellow-400 text-lg">$</span>
              <span className="text-white text-sm font-semibold">1000/H</span>
            </div>
          </div>

          {/* Bottom Row - Progress Bar */}
          <div className="w-full bg-green-500/80 rounded-full h-8 flex items-center px-3">
            <div className="flex items-center gap-2">
              <span className="text-yellow-400 text-lg">$</span>
              <span className="text-white text-sm font-semibold">0 / 100000</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Interaction Bar */}
      <div className="absolute bottom-20 left-4 right-4 z-40">
        <div className="flex items-center gap-3">
          {/* Chat Input */}
          <div className="flex-1 bg-gray-300/80 backdrop-blur-sm rounded-xl px-4 py-3 flex items-center gap-3">
            <input
              type="text"
              placeholder="Say Hi..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="flex-1 bg-transparent text-gray-700 placeholder-gray-500 text-sm focus:outline-none"
            />
            <span className="text-white text-xl">😊</span>
          </div>

          {/* PK Button */}
          <button className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center border-2 border-green-400">
            <span className="text-orange-500 text-sm font-bold">PK</span>
          </button>

          {/* Grid Button */}
          <button 
            onClick={() => onNavigate?.('video-call-tools')}
            className="w-12 h-12 bg-blue-400 rounded-full flex items-center justify-center border-2 border-blue-300"
          >
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z"></path>
            </svg>
          </button>
        </div>
      </div>

      {/* Footer Bar */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 z-50">
        <FooterBar onNavigate={onNavigate} />
      </div>
    </div>
  )
}

export default LiveStreamingPage
