import React, { useState } from 'react'
import FooterBar from '../components/FooterBar'

interface HostProfilePageProps {
  onNavigate?: (screen: string) => void
  onBack?: () => void
}

const HostProfilePage: React.FC<HostProfilePageProps> = ({ onNavigate }) => {
  const [_showGiftPanel, _setShowGiftPanel] = useState(false)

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
          {/* Left Side - Streamer Info */}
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
            <div className="w-8 h-10 bg-red-600 rounded-lg flex items-center justify-center">
              <span className="text-yellow-400 text-lg">👑</span>
            </div>
          </div>

          {/* Right Side - Viewer Counts */}
          <div className="flex items-center gap-2">
            <div className="text-center">
              <div className="w-8 h-8 rounded-full overflow-hidden mb-1">
                <img src="/Rectangle 22.png" alt="Viewer" className="w-full h-full object-cover" />
              </div>
              <span className="text-white text-xs">19.0k</span>
            </div>
            <div className="text-center">
              <div className="w-8 h-8 rounded-full overflow-hidden mb-1">
                <img src="/Rectangle 22.png" alt="Viewer" className="w-full h-full object-cover" />
              </div>
              <span className="text-white text-xs">10.0k</span>
            </div>
            <div className="text-center">
              <div className="w-8 h-8 rounded-full overflow-hidden mb-1">
                <img src="/Rectangle 22.png" alt="Viewer" className="w-full h-full object-cover" />
              </div>
              <span className="text-white text-xs">+98</span>
            </div>
          </div>
        </div>

        {/* Earnings Display */}
        <div className="mt-3 flex justify-center">
          <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full px-6 py-2">
            <span className="text-white font-bold text-sm">$ 100.10 k</span>
          </div>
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

      {/* W Logo */}
      <div className="absolute top-20 right-4 z-40">
        <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
          <span className="text-purple-600 font-bold text-sm">W</span>
        </div>
      </div>

      {/* Middle Section - Live Stream Seats */}
      <div className="absolute top-40 left-4 right-4 z-30">
        <div className="flex items-center justify-center gap-4">
          {/* Wamiqa Jain - Main Streamer */}
          <div className="text-center">
            <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-orange-400 bg-gradient-to-br from-orange-300 to-red-400 p-1">
              <img src="/Rectangle 22.png" alt="Wamiqa Jain" className="w-full h-full object-cover rounded-full" />
            </div>
            <p className="text-white text-xs mt-1">Wamiqa Jain</p>
          </div>

          {/* Meet Bros */}
          <div className="text-center">
            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-green-400 bg-gradient-to-br from-green-300 to-green-500 p-1">
              <img src="/Rectangle 22.png" alt="Meet Bros" className="w-full h-full object-cover rounded-full" />
            </div>
            <p className="text-white text-xs mt-1">Meet Bros</p>
            <p className="text-white text-xs">$ 0</p>
          </div>

          {/* Anushka */}
          <div className="text-center">
            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-yellow-400 bg-gradient-to-br from-yellow-300 to-orange-400 p-1">
              <img src="/Rectangle 22.png" alt="Anushka" className="w-full h-full object-cover rounded-full" />
            </div>
            <p className="text-white text-xs mt-1">Anushka</p>
            <p className="text-white text-xs">$ 0</p>
          </div>
        </div>

        {/* Seat Numbers */}
        <div className="flex justify-center gap-4 mt-4">
          {[3, 4, 5, 6, 7].map((seatNum) => (
            <div key={seatNum} className="text-center">
              <div className="w-12 h-12 bg-black/50 rounded-full flex items-center justify-center border-2 border-yellow-400">
                <span className="text-yellow-400 text-lg">👤</span>
              </div>
              <p className="text-white text-xs mt-1">Seat No:-{seatNum}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Main Profile Card */}
      <div className="absolute bottom-0 left-4 right-4 z-40">
        <div className="bg-gradient-to-br from-purple-400/80 to-pink-400/80 backdrop-blur-lg rounded-3xl p-6 relative">
          {/* Profile Picture - Overlapping */}
          <div className="absolute -top-16 left-1/2 transform -translate-x-1/2">
            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white bg-white p-1">
              <img src="/Rectangle 22.png" alt="Wamiqa Jain" className="w-full h-full object-cover rounded-full" />
            </div>
            {/* Alert Icon */}
            <div className="absolute -top-2 -left-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
              <span className="text-white text-xs">⚠️</span>
            </div>
            {/* @ Symbol */}
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
              <span className="text-white text-xs">@</span>
            </div>
          </div>

          {/* Profile Content */}
          <div className="mt-16 text-center">
            {/* Name & Verification */}
            <div className="flex items-center justify-center gap-2 mb-2">
              <h2 className="text-white text-xl font-bold">Wamiqa Jain</h2>
              <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs">✓</span>
              </div>
            </div>

            {/* ID & Location */}
            <div className="flex items-center justify-center gap-2 mb-3">
              <span className="text-white text-sm">ID : 7205322</span>
              <button className="w-4 h-4 bg-white/20 rounded flex items-center justify-center">
                <span className="text-white text-xs">📋</span>
              </button>
              <div className="w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs">📍</span>
              </div>
              <span className="text-white text-sm">India</span>
              <span className="text-white text-sm">♀️</span>
            </div>

            {/* Badges */}
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="bg-purple-600 rounded-lg px-3 py-1">
                <span className="text-white text-xs font-bold">LV 21</span>
              </div>
              <div className="bg-gray-600 rounded-lg px-3 py-1 flex items-center gap-1">
                <span className="text-white text-xs">🎤</span>
                <span className="text-white text-xs">11</span>
              </div>
              <div className="bg-orange-500 rounded-lg px-3 py-1">
                <span className="text-white text-xs font-bold">VIP4</span>
              </div>
            </div>

            {/* Medal Wall */}
            <div className="mb-4">
              <p className="text-white text-sm font-semibold mb-2">Medal Wall :</p>
              <div className="flex justify-center gap-3">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-lg">🐉</span>
                </div>
                <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-lg">🔥</span>
                </div>
                <div className="w-12 h-12 bg-blue-300 rounded-full flex items-center justify-center">
                  <span className="text-white text-lg">🐅</span>
                </div>
              </div>
            </div>

            {/* Engagement Stats */}
            <div className="flex items-center justify-center gap-6 mb-4">
              <div className="text-center">
                <p className="text-white text-sm font-bold">0</p>
                <p className="text-white text-xs">Followers</p>
              </div>
              <div className="w-px h-8 bg-white/30"></div>
              <div className="text-center">
                <p className="text-white text-sm font-bold">0</p>
                <p className="text-white text-xs">Following</p>
              </div>
              <div className="w-px h-8 bg-white/30"></div>
              <div className="text-center">
                <p className="text-white text-sm font-bold">0</p>
                <p className="text-white text-xs">Send</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3">
              <button className="flex-1 bg-gradient-to-r from-pink-500 to-purple-600 rounded-xl py-3 text-white font-semibold">
                Follow
              </button>
              <button className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center">
                <span className="text-white text-lg">💬</span>
              </button>
              <button className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center">
                <span className="text-white text-lg">📞</span>
              </button>
              <button 
                onClick={() => onNavigate?.('gift')}
                className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center"
              >
                <span className="text-white text-lg">🎁</span>
              </button>
            </div>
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

export default HostProfilePage
