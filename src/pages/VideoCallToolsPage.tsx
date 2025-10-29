import React from 'react'
import FooterBar from '../components/FooterBar'

interface VideoCallToolsPageProps {
  onNavigate?: (screen: string) => void
}

const VideoCallToolsPage: React.FC<VideoCallToolsPageProps> = ({ onNavigate }) => {
  return (
    <div
      className="w-full min-h-screen flex flex-col relative overflow-hidden"
      style={{
        maxWidth: '430px',
        
        background: '#000000',
        margin: '0 auto'
      }}
    >
      {/* Background Video Feed */}
      <div className="absolute inset-0">
        <img 
          src="/proton.png" 
          alt="Video Call Background" 
          className="w-full h-full object-cover"
        />
      </div>

      {/* Host/Main User Profile */}
      <div className="absolute top-12 left-4 z-40">
        <div className="bg-green-500/80 backdrop-blur-sm rounded-full px-4 py-2 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full overflow-hidden border border-white">
            <img src="/Rectangle 22.png" alt="Wamiqa J" className="w-full h-full object-cover" />
          </div>
          <div>
            <p className="text-white text-sm font-semibold">Wamiqa J..</p>
            <p className="text-white/80 text-xs">ID: 7205215</p>
          </div>
        </div>
        
        {/* Currency Display */}
        <div className="mt-2 bg-green-500/80 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-2">
          <span className="text-yellow-400 text-sm">🪙</span>
          <span className="text-white text-sm font-semibold">50k</span>
        </div>
      </div>

      {/* Participants/Controls */}
      <div className="absolute top-12 right-4 z-40">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-full overflow-hidden border border-white">
            <img src="/Rectangle 22.png" alt="Participant" className="w-full h-full object-cover" />
          </div>
          <div className="w-8 h-8 rounded-full overflow-hidden border border-white">
            <img src="/Rectangle 22.png" alt="Participant" className="w-full h-full object-cover" />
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

      {/* Bottom Sheet - Tools and Games */}
      <div className="absolute bottom-0 left-0 right-0 z-40 bg-gray-800/90 backdrop-blur-md rounded-t-3xl p-6">
        {/* Room Tools Section */}
        <div className="mb-6">
          <h2 className="text-white text-lg font-semibold mb-4">Room Tools</h2>
          <div className="grid grid-cols-4 gap-4">
            {/* Share */}
            <button className="flex flex-col items-center text-white text-xs">
              <div className="w-14 h-14 bg-gray-600 rounded-full flex items-center justify-center mb-2">
                <svg className="w-7 h-7 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M15 8a3 3 0 10-2.977-2.63l-4.94 2.47a3 3 0 100 4.319l4.94 2.47a3 3 0 10.832-1.664l-4.94-2.47a3.02 3.02 0 000-.629l4.94-2.47C13.456 7.68 14.19 8 15 8z"></path>
                </svg>
              </div>
              Share
            </button>

            {/* Flip Camera */}
            <button className="flex flex-col items-center text-white text-xs">
              <div className="w-14 h-14 bg-gray-600 rounded-full flex items-center justify-center mb-2">
                <svg className="w-7 h-7 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z"></path>
                </svg>
              </div>
              Flip Camera
            </button>

            {/* Sticker */}
            <button className="flex flex-col items-center text-white text-xs">
              <div className="w-14 h-14 bg-gray-600 rounded-full flex items-center justify-center mb-2">
                <span className="text-orange-400 text-2xl">🦊</span>
              </div>
              Sticker
            </button>

            {/* Micro */}
            <button className="flex flex-col items-center text-white text-xs">
              <div className="w-14 h-14 bg-gray-600 rounded-full flex items-center justify-center mb-2">
                <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8a1 1 0 10-2 0A5 5 0 015 8a1 1 0 00-2 0 7.001 7.001 0 006 6.93V17H6a1 1 0 100 2h8a1 1 0 100-2h-3v-2.07z" clipRule="evenodd"></path>
                </svg>
              </div>
              Micro
            </button>
          </div>
        </div>

        {/* Other Tools Section */}
        <div className="mb-6">
          <h2 className="text-white text-lg font-semibold mb-4">Other Tools</h2>
          <div className="grid grid-cols-4 gap-4">
            {/* Filter */}
            <button className="flex flex-col items-center text-white text-xs">
              <div className="w-14 h-14 bg-gray-600 rounded-full flex items-center justify-center mb-2">
                <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 3a1 1 0 011-1h12a1 1 0 011 1v3a1 1 0 01-.293.707L12 11.414V15a1 1 0 01-.293.707l-2 2A1 1 0 018 17v-5.586L3.293 6.707A1 1 0 013 6V3z" clipRule="evenodd"></path>
                </svg>
              </div>
              Filter
            </button>

            {/* Live Time */}
            <button className="flex flex-col items-center text-white text-xs">
              <div className="w-14 h-14 bg-gray-600 rounded-full flex items-center justify-center mb-2">
                <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center">
                  <span className="text-white text-xs font-bold">LIVE</span>
                </div>
              </div>
              Live Time
            </button>

            {/* Private Call */}
            <button className="flex flex-col items-center text-white text-xs">
              <div className="w-14 h-14 bg-gray-600 rounded-full flex items-center justify-center mb-2 relative">
                <svg className="w-7 h-7 text-red-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.774a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.06-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"></path>
                </svg>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">ON</span>
                </div>
              </div>
              Private Call
            </button>

            {/* Admin */}
            <button className="flex flex-col items-center text-white text-xs">
              <div className="w-14 h-14 bg-gray-600 rounded-full flex items-center justify-center mb-2">
                <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M11.49 3.17c-.38-1.16-1.8-1.16-2.18 0L7 7.17a1 1 0 01-.7.58l-4.47.65c-1.28.19-1.79 1.7-.88 2.61l3.24 3.16a1 1 0 01.29.88l-.76 4.45c-.22 1.27 1.12 2.24 2.2 1.62l4-2.1a1 1 0 01.92 0l4 2.1c1.08.62 2.42-.35 2.2-1.62l-.76-4.45a1 1 0 01.29-.88l3.24-3.16c.91-.91.4-2.42-.88-2.61l-4.47-.65a1 1 0 01-.7-.58l-2.31-4z" clipRule="evenodd"></path>
                </svg>
              </div>
              Admin
            </button>
          </div>
        </div>

        {/* Games Section */}
        <div>
          <h2 className="text-white text-lg font-semibold mb-4">Games</h2>
          <div className="grid grid-cols-4 gap-4">
            {/* Talk Guess */}
            <button className="flex flex-col items-center text-white text-xs">
              <div className="w-14 h-14 bg-gray-600 rounded-full flex items-center justify-center mb-2 overflow-hidden">
                <span className="text-2xl">🐱</span>
              </div>
              Talk Guess
            </button>

            {/* Draw Guess */}
            <button className="flex flex-col items-center text-white text-xs">
              <div className="w-14 h-14 bg-gray-600 rounded-full flex items-center justify-center mb-2">
                <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded flex items-center justify-center">
                  <span className="text-white text-xs font-bold">DRAW</span>
                </div>
              </div>
              Draw Guess
            </button>

            {/* Digit-Bomb */}
            <button className="flex flex-col items-center text-white text-xs">
              <div className="w-14 h-14 bg-gray-600 rounded-full flex items-center justify-center mb-2">
                <div className="w-10 h-10 bg-blue-500 rounded flex items-center justify-center">
                  <span className="text-white text-xs">💣</span>
                </div>
              </div>
              Digit-Bomb
            </button>

            {/* To Be Honest */}
            <button className="flex flex-col items-center text-white text-xs">
              <div className="w-14 h-14 bg-gray-600 rounded-full flex items-center justify-center mb-2">
                <div className="w-10 h-10 bg-white rounded flex items-center justify-center">
                  <span className="text-black text-xs font-bold">!</span>
                </div>
              </div>
              To Be Honest
            </button>

            {/* Clap at 7 */}
            <button className="flex flex-col items-center text-white text-xs">
              <div className="w-14 h-14 bg-gray-600 rounded-full flex items-center justify-center mb-2">
                <div className="w-10 h-10 bg-green-500 rounded flex items-center justify-center">
                  <span className="text-white text-xs font-bold">👏</span>
                </div>
              </div>
              Clap at 7
            </button>
          </div>
        </div>
      </div>

      {/* Footer Bar */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 z-50">
        <FooterBar onNavigate={onNavigate} />
      </div>
    </div>
  )
}

export default VideoCallToolsPage
