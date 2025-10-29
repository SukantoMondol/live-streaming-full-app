import React, { useState } from 'react'
import FooterBar from '../components/FooterBar'

interface VideoFeedPageProps {
  onNavigate?: (screen: string) => void
  onBack?: () => void
}

const VideoFeedPage: React.FC<VideoFeedPageProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState('Video')

  return (
    <div
      className="w-full min-h-screen flex flex-col relative overflow-hidden"
      style={{
        maxWidth: '430px',
        
        background: '#000000',
        margin: '0 auto'
      }}
    >
      {/* Background Video */}
      <div className="absolute inset-0">
        <img 
          src="/video.png" 
          alt="Video Background" 
          className="w-full h-full object-cover"
        />
      </div>


      {/* Navigation Pills */}
      <div className="absolute top-12 left-1/2 transform -translate-x-1/2 z-40">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('Follow')}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
              activeTab === 'Follow'
                ? 'bg-gray-500/80 text-white'
                : 'bg-gray-500/80 text-white'
            }`}
          >
            Follow
          </button>
          <button
            onClick={() => setActiveTab('Video')}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
              activeTab === 'Video'
                ? 'bg-gray-500/80 text-white border-2 border-green-400'
                : 'bg-gray-500/80 text-white'
            }`}
            style={{
              border: activeTab === 'Video' ? '2px solid #4ade80' : 'none'
            }}
          >
            Video
          </button>
          <button
            onClick={() => setActiveTab('Square')}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
              activeTab === 'Square'
                ? 'bg-gray-500/80 text-white'
                : 'bg-gray-500/80 text-white'
            }`}
          >
            Square
          </button>
        </div>
      </div>

      {/* Search Icon */}
      <div className="absolute top-12 right-4 z-40">
        <button className="w-8 h-8 flex items-center justify-center">
          <svg 
            className="w-6 h-6 text-purple-400" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
            style={{ filter: 'drop-shadow(0 0 8px rgba(168, 85, 247, 0.5))' }}
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </button>
      </div>

      {/* Text Overlay (Bottom Left) */}
      <div className="absolute bottom-32 left-4 z-40">
        <div className="space-y-2">
          <p className="text-white text-lg font-semibold">@dishi_007</p>
          <p className="text-white text-sm">but share cant #foryou</p>
          <p className="text-white text-sm">#snapyourlife</p>
        </div>
      </div>

      {/* Right Side Interactive Icons */}
      <div className="absolute right-4 top-1/2 transform -translate-y-1/2 z-40 flex flex-col gap-4">
        {/* Profile Picture with Plus */}
        <div className="relative">
          <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white">
            <img src="/Rectangle 22.png" alt="Profile" className="w-full h-full object-cover" />
          </div>
          <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center">
            <span className="text-white text-xs font-bold">+</span>
          </div>
        </div>

        {/* Heart Icon */}
        <button className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center">
          <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
            <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" />
          </svg>
        </button>

        {/* Effects/Filter Icon */}
        <button className="w-12 h-12 rounded-full flex items-center justify-center"
          style={{
            background: 'linear-gradient(135deg, #8B5CF6 0%, #F97316 50%, #EC4899 100%)'
          }}
        >
          <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M3 3a1 1 0 011-1h12a1 1 0 011 1v3a1 1 0 01-.293.707L12 11.414V15a1 1 0 01-.293.707l-2 2A1 1 0 018 17v-5.586L3.293 6.707A1 1 0 013 6V3z" clipRule="evenodd" />
          </svg>
        </button>

        {/* Share Icon */}
        <button className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
          <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
            <path d="M15 8a3 3 0 10-2.977-2.63l-4.94 2.47a3 3 0 100 4.319l4.94 2.47a3 3 0 10.832-1.664l-4.94-2.47a3.02 3.02 0 000-.629l4.94-2.47C13.456 7.68 14.19 8 15 8z" />
          </svg>
        </button>

        {/* Gift Box Icon */}
        <div className="relative">
          <button className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M4 3a2 2 0 100 4h12a2 2 0 100-4H4z" />
              <path fillRule="evenodd" d="M3 8h14v7a2 2 0 01-2 2H5a2 2 0 01-2-2V8zm5 3a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1z" clipRule="evenodd" />
            </svg>
          </button>
          
          {/* Floating Music Notes */}
          <div className="absolute -top-2 -left-2 flex flex-col gap-1">
            <div className="w-3 h-3 bg-gray-600 rounded-full flex items-center justify-center">
              <span className="text-white text-xs">♪</span>
            </div>
            <div className="w-3 h-3 bg-gray-600 rounded-full flex items-center justify-center">
              <span className="text-white text-xs">♪</span>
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

export default VideoFeedPage
