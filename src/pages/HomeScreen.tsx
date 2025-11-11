import React, { useState } from 'react'
import { motion } from 'framer-motion'
import FooterBar from '../components/FooterBar'


interface HomeScreenProps {
  onNavigate?: (screen: string) => void
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState('Explore')
  const [selectedCountry, setSelectedCountry] = useState('Philippines')

  const tabs = ['New', 'Explore', 'Party Room', 'Multi', 'PK']

  const liveStreams = [
    {
      id: 1,
      name: 'Himanshi Khurana',
      image: '/Rectangle 22.png',
      viewers: 91,
      isLive: true,
      userId: 1001 // BD business developer ID
    },
    {
      id: 2,
      name: 'Kaanch',
      image: '/Rectangle 4562.png',
      viewers: 91,
      isLive: true,
      userId: 1002 // BD business developer ID
    },
    {
      id: 3,
      name: 'Himanshi Khurana',
      image: '/Rectangle 4566.png',
      viewers: 91,
      isLive: true,
      userId: 1003 // BD business developer ID
    },
    {
      id: 4,
      name: 'Kaanch',
      image: '/image-2.png',
      viewers: 91,
      isLive: true,
      userId: 1004 // BD business developer ID
    }
  ]

  return (
    <div
      className="w-full min-h-screen flex flex-col relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #1a4d5c 0%, #4a2c5a 50%, #d45a5a 100%)'
      }}
    >
      {/* Header */}
      <div className="relative z-10 px-6 pt-8">
        {/* Logo and Action Icons */}
        <div className="flex justify-between items-center mb-4">
          <div
            className="w-8 h-8 bg-white rounded-full flex items-center justify-center"
            style={{ width: '32.94px', height: '33px' }}
          >
            <span className="text-purple-600 font-bold text-lg">W</span>
          </div>

          <div className="flex items-center space-x-3">
            {/* Search Icon - Magnifying Glass with gradient colors */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate?.('search')}
              style={{
                width: 42,
                height: 35,
                borderRadius: 7,
                background: "#463250",
                border: "none",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                boxShadow: "inset 0 1px 4px rgba(255,255,255,0.25), inset 0 1px 4px rgba(255,255,255,0.25)",
              }}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <defs>
                  <linearGradient id="searchGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#8A2BE2" />
                    <stop offset="50%" stopColor="#FF42A5" />
                    <stop offset="100%" stopColor="#FF8C42" />
                  </linearGradient>
                </defs>
                <circle cx="11" cy="11" r="8" fill="url(#searchGradient)" stroke="url(#searchGradient)" strokeWidth="2"/>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="m21 21-4.35-4.35" stroke="#000000"/>
                <circle cx="11" cy="11" r="6" fill="#DCDCDC" opacity="0.8"/>
              </svg>
            </motion.button>
            
            {/* Trophy Icon with gradient colors */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{
                width: 42,
                height: 35,
                borderRadius: 7,
                background: "#463250",
                border: "none",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                boxShadow: "inset 0 1px 4px rgba(255,255,255,0.25), inset 0 1px 4px rgba(255,255,255,0.25)",
              }}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <defs>
                  <linearGradient id="trophyGradient" x1="0%" y1="100%" x2="0%" y2="0%">
                    <stop offset="0%" stopColor="#FF42A5" />
                    <stop offset="100%" stopColor="#8A2BE2" />
                  </linearGradient>
                </defs>
                {/* Trophy body */}
                <path d="M8 6h8l-1 8H9l-1-8z" fill="url(#trophyGradient)" stroke="url(#trophyGradient)" strokeWidth="1"/>
                {/* Trophy handles */}
                <path d="M6 8l2-2" stroke="url(#trophyGradient)" strokeWidth="2" fill="none"/>
                <path d="M18 8l-2-2" stroke="url(#trophyGradient)" strokeWidth="2" fill="none"/>
                {/* Trophy base */}
                <rect x="6" y="14" width="12" height="2" fill="#323232"/>
                {/* Star */}
                <path d="M12 9l1.5 3h3l-2.5 2 1 3-2.5-2-2.5 2 1-3-2.5-2h3z" fill="#FFFFFF"/>
              </svg>
            </motion.button>
          </div>
        </div>

        {/* Navigation Tabs - Fully Responsive */}
        <div
          className="flex space-x-2 mb-4 overflow-x-auto"
          style={{ 
            width: '100%',
            WebkitOverflowScrolling: 'touch',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none'
          }}
        >
          <style>{`
            .tabs-container::-webkit-scrollbar {
              display: none;
            }
          `}</style>
          <div className="flex space-x-2 tabs-container" style={{ minWidth: 'max-content' }}>
            {tabs.map((tab) => (
              <motion.button
                key={tab}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setActiveTab(tab)
                  if (tab === 'Party Room') {
                    onNavigate?.('party-room')
                  } else if (tab === 'Multi') {
                    onNavigate?.('multi')
                  } else if (tab === 'PK') {
                    onNavigate?.('pk')
                  } else {
                    // New and Explore stay on home screen, just change active tab
                  }
                }}
                className={`rounded-lg font-medium transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                  activeTab === tab
                    ? 'bg-green-200 text-green-800 shadow-md'
                    : 'bg-gray-800 text-white'
                }`}
                style={{
                  padding: '8px 16px',
                  fontSize: 'clamp(11px, 2.5vw, 14px)',
                  minWidth: 'fit-content',
                  background: activeTab === tab ? '#B8EB85' : 'rgba(31, 41, 55, 0.8)',
                  color: activeTab === tab ? '#166534' : '#FFFFFF',
                  border: activeTab === tab ? 'none' : 'none',
                  boxShadow: activeTab === tab ? '0 2px 8px rgba(184, 235, 133, 0.3)' : 'none'
                }}
              >
                {tab}
              </motion.button>
            ))}
          </div>
        </div>
        {/* Global Section - Responsive */}
        <div className="flex items-center justify-between px-2 py-1.5 rounded-lg w-full flex-wrap gap-2">
          <div className="flex items-center space-x-2">
            <motion.div
              animate={{ 
                rotate: 360,
                scale: [1, 1.1, 1]
              }}
              transition={{ 
                rotate: { duration: 8, repeat: Infinity, ease: "linear" },
                scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
              }}
              className="w-4 h-4 flex-shrink-0"
            >
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                <defs>
                  <linearGradient id="planetGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#4A90E2" />
                    <stop offset="50%" stopColor="#7B68EE" />
                    <stop offset="100%" stopColor="#9370DB" />
                  </linearGradient>
                </defs>
                <circle cx="12" cy="12" r="10" fill="url(#planetGradient)" />
                <ellipse cx="12" cy="12" rx="12" ry="3" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1" opacity="0.6" />
                <ellipse cx="12" cy="12" rx="8" ry="2" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" opacity="0.4" />
                <circle cx="8" cy="8" r="1.5" fill="rgba(255,255,255,0.2)" />
                <circle cx="15" cy="10" r="1" fill="rgba(255,255,255,0.15)" />
                <circle cx="10" cy="15" r="0.8" fill="rgba(255,255,255,0.1)" />
              </svg>
            </motion.div>
            <span className="text-white text-xs font-medium whitespace-nowrap">Global</span>
          </div>

          <div className="flex items-center space-x-2 flex-wrap">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate?.('country')}
              className={`px-2 sm:px-3 py-1 rounded-full text-xs font-medium transition-all duration-300 whitespace-nowrap ${
                selectedCountry === 'Philippines' ? 'bg-blue-500 text-white' : 'bg-white/30 text-white'
              }`}
            >
              🇵🇭 <span className="hidden sm:inline">Philippines</span><span className="sm:hidden">PH</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCountry('Turkey')}
              className={`px-2 py-1 rounded-full text-xs font-medium transition-all duration-300 whitespace-nowrap ${
                selectedCountry === 'Turkey' ? 'bg-red-500 text-white' : 'bg-white/30 text-white'
              }`}
            >
              🇹🇷 <span className="hidden sm:inline">Turkey</span><span className="sm:hidden">TR</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-5 h-5 bg-white/30 rounded-full flex items-center justify-center flex-shrink-0"
            >
              <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" />
              </svg>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-5 py-4 pb-32 overflow-y-auto">
        {/* Promotional Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative mb-6 rounded-xl overflow-hidden w-full"
          style={{ maxWidth: '100%', height: '116px' }}
        >
          <img
            src="/my_create_bj 1.png"
            alt="Promotional Banner"
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-1">
            <div className="w-2 h-2 bg-white rounded-full"></div>
            <div className="w-2 h-2 bg-white/50 rounded-full"></div>
            <div className="w-2 h-2 bg-white/50 rounded-full"></div>
          </div>
        </motion.div>

        {/* Live Stream Grid - Fully Responsive */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {liveStreams.map((stream, index) => (
            <motion.div
              key={stream.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              onClick={() => onNavigate?.('user-live')}
              className="relative cursor-pointer w-full"
              style={{
                borderRadius: '25px',
                background: '#D9D9D9',
                boxShadow: 'inset 0 1px 4px rgba(255, 255, 255, 0.25), inset 0 1px 4px rgba(255, 255, 255, 0.25)',
                overflow: 'hidden',
                aspectRatio: '9/12'
              }}
            >
              {/* Image Section */}
              <div className="relative w-full h-3/4 overflow-hidden">
                <img
                  src={stream.image}
                  alt={stream.name}
                  className="w-full h-full object-cover"
                />

                <div className="absolute bottom-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded font-semibold">
                  Live
                </div>

                <div className="absolute bottom-2 right-2 bg-black/50 text-white text-xs px-2 py-1 rounded backdrop-blur-sm">
                  👁️ {stream.viewers}
                </div>
              </div>

              {/* Text Section */}
              <div
                className="flex items-center justify-start px-3 py-2 h-1/4"
                style={{ 
                  width: '100%',
                  background: '#D9D9D9',
                  boxShadow: 'inset 0 1px 4px rgba(255, 255, 255, 0.08), inset 0 1px 4px rgba(255, 255, 255, 0.08)'
                }}
              >
                <span 
                  className="text-white font-medium truncate w-full"
                  style={{
                    fontSize: 'clamp(10px, 2.5vw, 12px)',
                    lineHeight: '18px',
                    textAlign: 'left'
                  }}
                >
                  {stream.name}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <FooterBar onNavigate={onNavigate} />
    </div>
  )
}

export default HomeScreen
