import React, { useState } from 'react'
import FooterBar from '../components/FooterBar'
import Header from '../components/Header'

interface MultiScreenProps {
  onNavigate?: (screen: string) => void
  onBack?: () => void
}

const MultiScreen: React.FC<MultiScreenProps> = ({ onNavigate, onBack }) => {
  const [_activeTab, setActiveTab] = useState('Multi')

  const liveStreams = [
    {
      id: 1,
      name: 'Himanshi Khurana',
      location: 'Habiganj District, bangladesh',
      image: '/Rectangle 22.png',
      viewers: 500,
      userId: 1001,
      isLive: true,
      sentiment: 'Sentimental'
    },
    {
      id: 2,
      name: 'Kaanch',
      location: 'Habiganj District, bangladesh',
      image: '/Rectangle 4562.png',
      viewers: 500,
      userId: 1002,
      isLive: true,
      banner: 'HAPPY NEW YEAR'
    },
    {
      id: 3,
      name: 'Himanshi Khurana',
      location: 'Habiganj District, bangladesh',
      image: '/Rectangle 4566.png',
      viewers: 500,
      userId: 1003,
      isLive: true,
      sentiment: 'Sentimental'
    },
    {
      id: 4,
      name: 'Kaanch',
      location: 'Habiganj District, bangladesh',
      image: '/image-2.png',
      viewers: 500,
      userId: 1004,
      isLive: true,
      banner: 'HAPPY NEW YEAR'
    },
    {
      id: 5,
      name: 'Alexandra',
      location: 'Habiganj District, bangladesh',
      image: '/Rectangle 22.png',
      viewers: 500,
      userId: 1005,
      isLive: true,
      sentiment: 'Sentimental'
    },
    {
      id: 6,
      name: 'Sophia',
      location: 'Habiganj District, bangladesh',
      image: '/Rectangle 4562.png',
      viewers: 500,
      userId: 1006,
      isLive: true,
      banner: 'HAPPY NEW YEAR'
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
      <Header onNavigate={onNavigate} onBack={onBack} />
      
      <div className="px-6 pb-4">

        {/* Navigation Tabs */}
        <div className="flex gap-2 mb-4">
          {['New', 'Explore', 'Party room', 'Multi', 'PK'].map((tab) => (
            <button
              key={tab}
              onClick={() => {
                setActiveTab(tab)
                if (tab === 'Party room') {
                  onNavigate?.('party-room')
                } else if (tab === 'PK') {
                  onNavigate?.('pk')
                }
              }}
              className={`px-3 py-1 rounded-lg text-sm font-medium ${
                tab === 'Multi'
                  ? 'bg-green-400 text-white'
                  : 'bg-white/30 text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Country and Filter */}
        <div className="flex items-center justify-between mb-4">
          <button className="bg-white/30 backdrop-blur rounded-full px-4 py-2 flex items-center gap-2">
            <span className="text-lg">🇵🇭</span>
            <span className="text-white text-sm font-semibold">Philippines</span>
          </button>
          <button className="w-8 h-8 bg-white/20 backdrop-blur rounded-lg flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" />
            </svg>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-5 py-4 pb-32 overflow-y-auto">
        <div className="grid grid-cols-2 gap-4">
          {liveStreams.map((stream) => (
            <div
              key={stream.id}
              className="bg-white/10 rounded-2xl overflow-hidden relative"
              style={{
                width: '189px',
                height: '300px'
              }}
            >
              {/* Image */}
              <div className="relative w-full h-[220px]">
                <img
                  src={stream.image}
                  alt={stream.name}
                  className="w-full h-full object-cover"
                />

                {/* Overlays */}
                {stream.sentiment && (
                  <div className="absolute top-2 left-2 bg-green-500 rounded-lg px-2 py-1">
                    <p className="text-white text-xs font-semibold">{stream.sentiment}</p>
                  </div>
                )}

                {stream.banner && (
                  <div className="absolute top-2 left-2">
                    <p className="text-green-500 font-bold text-lg">{stream.banner}</p>
                  </div>
                )}

                {stream.viewers && (
                  <div className="absolute top-2 right-2 text-white font-semibold text-sm">
                    {stream.viewers}
                  </div>
                )}

                {/* Bottom viewers icons */}
                <div className="absolute bottom-2 left-2 flex items-center gap-1">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-6 h-6 rounded-full bg-white overflow-hidden">
                      <span className="text-xs">😊</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Text Section */}
              <div className="p-3">
                <p className="text-white font-semibold text-sm truncate flex items-center gap-1">
                  {stream.name}
                  <span>😊</span>
                </p>
                <p className="text-white/70 text-xs truncate">{stream.location}</p>
                <p className="text-white/50 text-xs mt-1">ID: {stream.userId}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2">
        <FooterBar onNavigate={onNavigate} />
      </div>
    </div>
  )
}

export default MultiScreen
