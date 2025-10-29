import React, { useState } from 'react'
import { motion } from 'framer-motion'

interface LeaderboardPageProps {
  onNavigate?: (screen: string) => void
  onBack?: () => void
}

const LeaderboardPage: React.FC<LeaderboardPageProps> = ({ onNavigate }) => {
  const [activeCategory, setActiveCategory] = useState('Host')
  const [activeTimeframe, setActiveTimeframe] = useState('Daily')

  const topThree = [
    {
      rank: 2,
      name: 'Alex Media',
      score: '15000',
      avatar: '/Rectangle 22.png',
      medalColor: 'from-teal-400 to-teal-600',
      ribbonColor: 'bg-teal-500',
      shieldColor: 'bg-teal-500',
      position: 'left'
    },
    {
      rank: 1,
      name: 'Sexy Mercy',
      score: '15000',
      avatar: '/Rectangle 22.png',
      medalColor: 'from-yellow-400 to-yellow-600',
      ribbonColor: 'bg-red-500',
      shieldColor: 'bg-red-500',
      position: 'center',
      crown: true
    },
    {
      rank: 3,
      name: 'Savon Oliva',
      score: '15000',
      avatar: '/Rectangle 22.png',
      medalColor: 'from-yellow-500 to-orange-500',
      ribbonColor: 'bg-purple-500',
      shieldColor: 'bg-purple-500',
      position: 'right'
    }
  ]

  const lowerRanks = [
    { rank: 4, name: 'Jenny Wilson', score: '15000', avatar: '/Rectangle 22.png', emojis: ['🔥', '☘️'] },
    { rank: 5, name: 'Devon Lane', score: '15000', avatar: '/Rectangle 22.png', emojis: ['🔥', '☘️'] },
    { rank: 6, name: 'Robert Fox', score: '15000', avatar: '/Rectangle 22.png', emojis: ['🔥', '☘️'] },
    { rank: 7, name: 'Darlene Robertson', score: '15000', avatar: '/Rectangle 22.png', emojis: [] },
    { rank: 8, name: 'Kristin Watson', score: '15000', avatar: '/Rectangle 22.png', emojis: [], special: true },
    { rank: 9, name: 'Robert Fox', score: '15000', avatar: '/Rectangle 22.png', emojis: ['🔥', '☘️'] },
    { rank: 10, name: 'Jerome Bell', score: '15000', avatar: '/Rectangle 22.png', emojis: ['🔥', '☘️'] }
  ]

  return (
    <div
      className="w-full min-h-screen flex flex-col relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #1F2937 0%, #111827 100%)'
      }}
    >
      {/* Header */}
      <div className="relative z-40 pt-12 pb-6 px-6 flex items-center justify-between">
        <button 
          onClick={() => onNavigate?.('profile')}
          className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center"
        >
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className="text-xl font-bold text-white">Leaderboard</h1>
        <div className="flex items-center gap-2">
          <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
          </svg>
          <span className="text-white text-sm">Last Month</span>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="relative z-40 px-6 mb-4">
        <div className="flex justify-center gap-6">
          <button
            onClick={() => setActiveCategory('Host')}
            className={`text-sm font-medium transition-all ${
              activeCategory === 'Host' ? 'text-green-400' : 'text-white'
            }`}
          >
            Host
          </button>
          <button
            onClick={() => setActiveCategory('Rich')}
            className={`text-sm font-medium transition-all ${
              activeCategory === 'Rich' ? 'text-green-400' : 'text-white'
            }`}
          >
            Rich
          </button>
          <button
            onClick={() => setActiveCategory('Gifter')}
            className={`text-sm font-medium transition-all ${
              activeCategory === 'Gifter' ? 'text-green-400' : 'text-white'
            }`}
          >
            Gifter
          </button>
        </div>
      </div>

      {/* Timeframe Buttons */}
      <div className="relative z-40 px-6 mb-6">
        <div className="flex justify-end gap-2">
          <button
            onClick={() => setActiveTimeframe('Daily')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              activeTimeframe === 'Daily' 
                ? 'bg-gray-700 text-white' 
                : 'bg-gray-600 text-white'
            }`}
          >
            Daily
          </button>
          <button
            onClick={() => setActiveTimeframe('Weekly')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              activeTimeframe === 'Weekly' 
                ? 'bg-gray-700 text-white' 
                : 'bg-gray-600 text-white'
            }`}
          >
            Weekly
          </button>
        </div>
      </div>

      {/* Top 3 Ranks Section */}
      <div className="relative z-40 px-6 mb-6">
        <div className="flex justify-center items-end gap-4">
          {topThree.map((player, index) => (
            <motion.div
              key={index}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className={`relative ${player.position === 'center' ? 'order-2' : player.position === 'left' ? 'order-1' : 'order-3'}`}
            >
              {/* Medal Design */}
              <div className={`relative w-24 h-32 rounded-full bg-gradient-to-br ${player.medalColor} flex flex-col items-center justify-center overflow-hidden`}>
                {/* Radiating spikes */}
                <div className="absolute inset-0">
                  {[...Array(8)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-1 h-8 bg-white/30 transform origin-bottom"
                      style={{
                        transform: `rotate(${i * 45}deg) translateY(-16px)`,
                        left: '50%',
                        top: '50%',
                        marginLeft: '-2px'
                      }}
                    />
                  ))}
                </div>

                {/* Crown for first place */}
                {player.crown && (
                  <div className="absolute -top-4 z-20">
                    <svg className="w-8 h-8 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  </div>
                )}

                {/* Profile Picture */}
                <div className="relative z-10 w-16 h-16 rounded-full overflow-hidden border-2 border-white mb-2">
                  <img src={player.avatar} alt={player.name} className="w-full h-full object-cover" />
                </div>

                {/* Name */}
                <p className="text-white text-xs font-semibold mb-1 relative z-10">{player.name}</p>

                {/* Score */}
                <div className="flex items-center gap-1 relative z-10">
                  <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd" />
                  </svg>
                  <span className="text-white text-xs">{player.score}</span>
                </div>

                {/* Ribbon Banner */}
                <div className={`absolute bottom-0 left-0 right-0 h-4 ${player.ribbonColor} flex items-center justify-center`}>
                  <span className="text-white text-xs font-bold">#{player.rank}</span>
                </div>

                {/* Shield Element */}
                <div className={`absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-6 h-4 ${player.shieldColor} rounded-b-full`}></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lower Ranks Section */}
      <div className="flex-1 px-6 pb-20 overflow-y-auto">
        <div className="space-y-3">
          {lowerRanks.map((player, index) => (
            <motion.div
              key={index}
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="flex items-center bg-gray-800/50 backdrop-blur-sm rounded-xl p-4"
            >
              {/* Rank Number */}
              <div className="w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center mr-4">
                <span className="text-white text-lg font-bold">{player.rank}</span>
              </div>

              {/* Profile Picture */}
              <div className={`w-12 h-12 rounded-full overflow-hidden mr-4 ${player.special ? 'border-2 border-yellow-400' : ''}`}>
                <img src={player.avatar} alt={player.name} className="w-full h-full object-cover" />
              </div>

              {/* Name and Emojis */}
              <div className="flex-1 flex items-center gap-2">
                <span className="text-white text-sm font-medium">{player.name}</span>
                {player.emojis.map((emoji, emojiIndex) => (
                  <span key={emojiIndex} className="text-lg">{emoji}</span>
                ))}
              </div>

              {/* Score */}
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd" />
                </svg>
                <span className="text-white text-sm font-medium">{player.score}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default LeaderboardPage
