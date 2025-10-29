import React from 'react'
import FooterBar from '../components/FooterBar'

interface RoomToolsPageProps {
  onNavigate?: (screen: string) => void
  onBack?: () => void
}

const RoomToolsPage: React.FC<RoomToolsPageProps> = ({ onNavigate }) => {
  return (
    <div
      className="w-full min-h-screen flex flex-col relative overflow-hidden"
      style={{
        maxWidth: '430px',
        
        background: '#000000',
        margin: '0 auto'
      }}
    >
      {/* Background Image - Streamer */}
      <div className="absolute inset-0">
        <img 
          src="/user.jpg" 
          alt="Streamer Background" 
          className="w-full h-full object-cover"
        />
      </div>

      {/* Streamer Info Capsule */}
      <div className="absolute top-12 left-4 z-40">
        <div className="bg-white/20 backdrop-blur-sm rounded-full px-3 py-2 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-green-400">
            <img src="/Rectangle 22.png" alt="Wamiqa J" className="w-full h-full object-cover" />
          </div>
          <div>
            <p className="text-white text-sm font-semibold">Wamiqa J..</p>
            <p className="text-white/80 text-xs">ID: 7205215</p>
          </div>
          <button className="w-6 h-6 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center">
            <span className="text-white text-sm font-bold">+</span>
          </button>
        </div>
      </div>

      {/* Viewer/Host Badges */}
      <div className="absolute top-12 right-4 z-40">
        <div className="flex items-center gap-2">
          <div className="w-8 h-10 bg-red-600 rounded-lg flex items-center justify-center">
            <span className="text-yellow-400 text-lg">🛡️</span>
          </div>
          <div className="flex -space-x-1">
            <div className="w-6 h-6 rounded-full overflow-hidden border border-white">
              <img src="/Rectangle 22.png" alt="Viewer" className="w-full h-full object-cover" />
            </div>
            <div className="w-6 h-6 rounded-full overflow-hidden border border-white">
              <img src="/Rectangle 22.png" alt="Viewer" className="w-full h-full object-cover" />
            </div>
            <div className="w-6 h-6 rounded-full overflow-hidden border border-white">
              <img src="/Rectangle 22.png" alt="Viewer" className="w-full h-full object-cover" />
            </div>
          </div>
          <span className="text-white text-sm">+98</span>
        </div>
      </div>

      {/* Earnings Display */}
      <div className="absolute top-20 left-4 z-40">
        <div className="bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 flex items-center gap-2">
          <span className="text-yellow-400 text-lg">$</span>
          <span className="text-white font-semibold text-sm">100.10 k</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="absolute top-16 right-4 z-40 flex flex-col gap-2">
        <button 
          onClick={() => onNavigate?.('home')}
          className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center"
        >
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
          <span className="text-purple-600 font-bold text-sm">W</span>
        </button>
      </div>

      {/* Room Tools and Playlist Overlay */}
      <div className="absolute bottom-0 left-0 right-0 z-40 bg-black/70 backdrop-blur-md rounded-t-3xl p-6">
        {/* Room Tools Section */}
        <h2 className="text-white text-lg font-semibold mb-4">Room Tools</h2>
        <div className="grid grid-cols-3 gap-4 mb-6">
          {/* Messages */}
          <button className="flex flex-col items-center text-white text-xs">
            <div className="w-14 h-14 rounded-full bg-blue-500/30 flex items-center justify-center mb-1">
              <svg className="w-7 h-7 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"></path>
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"></path>
              </svg>
            </div>
            Messages
          </button>

          {/* Sound */}
          <button className="flex flex-col items-center text-white text-xs">
            <div className="w-14 h-14 rounded-full bg-blue-500/30 flex items-center justify-center mb-1">
              <svg className="w-7 h-7 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.383 3.076a1 1 0 01.217 1.397l-2.5 3.5a1 1 0 01-1.6-.2L4.5 6.5a1 1 0 011.5-1.5l.5.5 1.5-2a1 1 0 011.383-.424zM10 8a2 2 0 100 4 2 2 0 000-4zM10 2a8 8 0 100 16 8 8 0 000-16z"></path>
              </svg>
            </div>
            Sound
          </button>

          {/* Share */}
          <button className="flex flex-col items-center text-white text-xs">
            <div className="w-14 h-14 rounded-full bg-blue-500/30 flex items-center justify-center mb-1">
              <svg className="w-7 h-7 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M15 8a3 3 0 10-2.977-2.63l-4.94 2.47a3 3 0 100 4.319l4.94 2.47a3 3 0 10.832-1.664l-4.94-2.47a3.02 3.02 0 000-.629l4.94-2.47C13.456 7.68 14.19 8 15 8z"></path>
              </svg>
            </div>
            Share
          </button>

          {/* Report */}
          <button className="flex flex-col items-center text-white text-xs">
            <div className="w-14 h-14 rounded-full bg-blue-500/30 flex items-center justify-center mb-1">
              <svg className="w-7 h-7 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"></path>
              </svg>
            </div>
            Report
          </button>

          {/* Effect&Msg */}
          <button className="flex flex-col items-center text-white text-xs">
            <div className="w-14 h-14 rounded-full bg-blue-500/30 flex items-center justify-center mb-1">
              <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd"></path>
              </svg>
            </div>
            Effect&Msg
          </button>

          {/* Games */}
          <button className="flex flex-col items-center text-white text-xs">
            <div className="w-14 h-14 rounded-full bg-blue-500/30 flex items-center justify-center mb-1">
              <svg className="w-7 h-7 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M11 17a1 1 0 001.447.894l4-2A1 1 0 0017 15V9.236a1 1 0 00-1.447-.894l-4 2a1 1 0 00-.553.894V17zM15.211 6.276a1 1 0 000-1.788L12.003 3.25a.5.5 0 00-.5-.5h-1.006a.5.5 0 00-.5.5L7.789 4.488a1 1 0 000 1.788l3.208 1.604a.5.5 0 00.5.5h1.006a.5.5 0 00.5-.5l3.208-1.604zM4 14a1 1 0 001 1h.01a1 1 0 001-1V7a1 1 0 00-1-1H5a1 1 0 00-1 1v7z"></path>
              </svg>
            </div>
            Games
          </button>
        </div>

        {/* Playlist Section */}
        <h2 className="text-white text-lg font-semibold mb-4">Playlist</h2>
        <div className="grid grid-cols-4 gap-4">
          {/* Rewards */}
          <button className="flex flex-col items-center text-white text-xs">
            <div className="w-14 h-14 rounded-full bg-blue-500/30 flex items-center justify-center mb-1">
              <svg className="w-7 h-7 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
              </svg>
            </div>
            Rewards
          </button>

          {/* Store */}
          <button className="flex flex-col items-center text-white text-xs">
            <div className="w-14 h-14 rounded-full bg-blue-500/30 flex items-center justify-center mb-1">
              <svg className="w-7 h-7 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M3 1a1 1 0 00-1 1v12a1 1 0 001 1h14a1 1 0 001-1V2a1 1 0 00-1-1H3zm0 3h14v10H3V4zm0 0h14v10H3V4z"></path>
              </svg>
            </div>
            Store
          </button>

          {/* VIP */}
          <button className="flex flex-col items-center text-white text-xs">
            <div className="w-14 h-14 rounded-full bg-blue-500/30 flex items-center justify-center mb-1">
              <svg className="w-7 h-7 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 2a5 5 0 00-5 5v2a2 2 0 00-2 2v5a2 2 0 002 2h10a2 2 0 002-2v-5a2 2 0 00-2-2V7a5 5 0 00-5-5zm0 2a3 3 0 013 3v2a2 2 0 002 2v5H5V9a2 2 0 002-2V7a3 3 0 013-3z"></path>
              </svg>
            </div>
            VIP
          </button>

          {/* Guardian */}
          <button className="flex flex-col items-center text-white text-xs">
            <div className="w-14 h-14 rounded-full bg-blue-500/30 flex items-center justify-center mb-1">
              <svg className="w-7 h-7 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
              </svg>
            </div>
            Guardian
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

export default RoomToolsPage
