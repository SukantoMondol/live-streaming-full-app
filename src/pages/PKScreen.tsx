import React, { useState } from 'react'
import FooterBar from '../components/FooterBar'

interface PKScreenProps {
  onNavigate?: (screen: string) => void
  onBack?: () => void
}

const PKScreen: React.FC<PKScreenProps> = ({ onNavigate, onBack: _onBack }) => {
  const [_activeTab, setActiveTab] = useState('Pk')

  const pkBattles = [
    {
      leftUser: { name: 'Himanshi Khurana 😉', image: '/Rectangle 22.png', score: 0, userId: 1001 },
      rightUser: { name: 'Himanshi Khurana 😉', image: '/Rectangle 4562.png', score: 563145, userId: 1002 }
    },
    {
      leftUser: { name: 'Sarah Wilson', image: '/Rectangle 4566.png', score: 0, userId: 1003 },
      rightUser: { name: 'Emma Johnson', image: '/image-2.png', score: 563145, userId: 1004 }
    },
    {
      leftUser: { name: 'Alex Thompson', image: '/Rectangle 22.png', score: 0, userId: 1005 },
      rightUser: { name: 'Himanshi Khurana', image: '/Rectangle 4562.png', score: 563145, userId: 1001 }
    },
    {
      leftUser: { name: 'Mike Davis', image: '/Rectangle 4566.png', score: 3564, userId: 1006 },
      rightUser: { name: 'Lisa Anderson', image: '/image-2.png', score: 45, userId: 1007 }
    }
  ]

  const calculatePercentage = (score1: number, score2: number) => {
    const total = score1 + score2
    if (total === 0) return 50
    return (score1 / total) * 100
  }

  return (
    <div
      className="w-full min-h-screen flex flex-col relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #1a4d5c 0%, #4a2c5a 50%, #d45a5a 100%)'
      }}
    >
      {/* Header */}
      
      <div className="px-6 pb-4">

        {/* Navigation Tabs */}
        <div className="flex gap-2 mb-4">
          {['New', 'Explore', 'Party room', 'Multi', 'Pk'].map((tab) => (
            <button
              key={tab}
              onClick={() => {
                setActiveTab(tab)
                if (tab === 'Party room') {
                  onNavigate?.('party-room')
                } else if (tab === 'Multi') {
                  onNavigate?.('multi')
                }
              }}
              className={`px-3 py-1 rounded-lg text-sm font-medium ${
                tab === 'Pk'
                  ? 'bg-green-500 text-white border-2 border-green-400'
                  : 'bg-white/30 text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-6 pb-32 overflow-y-auto">
        <div className="space-y-4">
          {pkBattles.map((battle, index) => {
            const leftPercentage = calculatePercentage(battle.leftUser.score, battle.rightUser.score)
            const rightPercentage = calculatePercentage(battle.rightUser.score, battle.leftUser.score)

            return (
              <div
                key={index}
                className="bg-white rounded-3xl p-6 shadow-xl"
              >
                <div className="flex items-center justify-between mb-4">
                  {/* Left User */}
                  <div className="flex-1 flex flex-col items-center">
                    <div className="w-24 h-24 rounded-full overflow-hidden mb-2">
                      <img
                        src={battle.leftUser.image}
                        alt={battle.leftUser.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <p className="text-gray-800 font-semibold text-sm text-center">{battle.leftUser.name}</p>
                  </div>

                  {/* VS Icon */}
                  <div className="px-4 flex-shrink-0">
                    <div className="relative">
                      <span className="text-4xl font-bold text-gray-800">VS</span>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <svg className="w-8 h-8 text-purple-500" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Right User */}
                  <div className="flex-1 flex flex-col items-center">
                    <div className="w-24 h-24 rounded-full overflow-hidden mb-2">
                      <img
                        src={battle.rightUser.image}
                        alt={battle.rightUser.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <p className="text-gray-800 font-semibold text-sm text-center">{battle.rightUser.name}</p>
                  </div>
                </div>

                {/* Score Bar */}
                <div className="relative h-3 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="absolute left-0 top-0 h-full bg-red-500 rounded-l-full"
                    style={{ width: `${leftPercentage}%` }}
                  ></div>
                  <div
                    className="absolute right-0 top-0 h-full bg-purple-500 rounded-r-full"
                    style={{ width: `${rightPercentage}%` }}
                  ></div>
                </div>

                {/* Scores */}
                <div className="flex justify-between items-center mt-3">
                  <div className="flex items-center gap-1">
                    <svg className="w-5 h-5 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-800 font-bold">{battle.leftUser.score.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-gray-800 font-bold">{battle.rightUser.score.toLocaleString()}</span>
                    <svg className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 z-50">
        <FooterBar onNavigate={onNavigate} />
      </div>
    </div>
  )
}

export default PKScreen
