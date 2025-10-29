import React, { useState } from 'react'
import FooterBar from '../components/FooterBar'

interface LiveSetupPageProps {
  onNavigate?: (screen: string) => void
  onBack?: () => void
}

const LiveSetupPage: React.FC<LiveSetupPageProps> = ({ onNavigate }) => {
  const [title, setTitle] = useState('')
  const [isPublic, setIsPublic] = useState(true)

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

      {/* Close Button */}
      <button 
        onClick={() => onNavigate?.('home')}
        className="absolute top-12 right-4 w-10 h-10 bg-red-600 rounded-full flex items-center justify-center z-50"
      >
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      {/* Semi-Transparent Overlay */}
      <div className="absolute top-20 left-4 right-4 z-40">
        <div 
          className="rounded-2xl p-6"
          style={{
            background: 'rgba(255, 255, 255, 0.15)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
          }}
        >
          <div className="flex items-start gap-4">
            {/* Profile Picture/Parrot Icon */}
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 rounded-xl overflow-hidden bg-white/20 border-2 border-white/30">
                <img 
                  src="/thamble.png" 
                  alt="Parrot" 
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Edit Button */}
              <button className="mt-3 px-4 py-2 bg-gray-600/80 backdrop-blur-sm rounded-lg">
                <span className="text-white text-sm font-medium">Edit</span>
              </button>
            </div>

            {/* Right Side Content */}
            <div className="flex-1">
              {/* Title Input */}
              <input
                type="text"
                placeholder="Add a title to chat"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-white/20 backdrop-blur-sm rounded-lg px-4 py-3 text-white placeholder-white/70 text-sm focus:outline-none focus:ring-2 focus:ring-white/30 mb-3"
              />

              {/* Public Button */}
              <button 
                onClick={() => setIsPublic(!isPublic)}
                className={`px-4 py-2 rounded-lg flex items-center gap-2 ${
                  isPublic 
                    ? 'bg-orange-400/80 backdrop-blur-sm' 
                    : 'bg-gray-600/80 backdrop-blur-sm'
                }`}
              >
                <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z"></path>
                  </svg>
                </div>
                <span className="text-white text-sm font-medium">Public</span>
              </button>
            </div>
          </div>

          {/* Virtual Host Text */}
          <div className="mt-4">
            <p className="text-white text-sm font-medium">#Virtual Host</p>
          </div>
        </div>
      </div>

      {/* Bottom UI Elements */}
      <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 z-40">
        <div className="flex items-center gap-4">
          {/* Blue Circular Icon */}
          <button className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center shadow-lg">
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
            </svg>
          </button>

          {/* Red Circular Icon */}
          <button className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center shadow-lg">
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd"></path>
            </svg>
          </button>
        </div>
      </div>

      {/* Live Button */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-40">
        <button 
          onClick={() => onNavigate?.('live-streaming')}
          className="w-80 h-14 rounded-full flex items-center justify-center shadow-lg"
          style={{
            background: 'linear-gradient(90deg, #8B5CF6 0%, #EC4899 100%)'
          }}
        >
          <span className="text-white text-lg font-bold">Live</span>
        </button>
      </div>

      {/* Footer Bar */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 z-50">
        <FooterBar onNavigate={onNavigate} />
      </div>
    </div>
  )
}

export default LiveSetupPage
