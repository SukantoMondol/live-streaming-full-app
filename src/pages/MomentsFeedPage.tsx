import React, { useState } from 'react'
import FooterBar from '../components/FooterBar'

interface MomentsFeedPageProps {
  onNavigate?: (screen: string) => void
  onBack?: () => void
}

const MomentsFeedPage: React.FC<MomentsFeedPageProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState('Follow')

  return (
    <div
      className="w-full min-h-screen flex flex-col relative overflow-hidden"
      style={{
        maxWidth: '430px',
        
        background: 'linear-gradient(90deg, #D1FAE5 0%, #E9D5FF 100%)',
        margin: '0 auto'
      }}
    >
      {/* Top Navigation/Filter Bar */}
      <div className="absolute top-12 left-4 right-4 z-40">
        <div className="flex items-center gap-3 mb-4">
          {/* Filter Buttons */}
          <button
            onClick={() => setActiveTab('Follow')}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
              activeTab === 'Follow'
                ? 'bg-green-400 text-white'
                : 'border-2 border-green-400 bg-transparent text-green-500'
            }`}
          >
            Follow
          </button>
          <button
            onClick={() => onNavigate?.('video-feed')}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
              activeTab === 'Video'
                ? 'bg-green-400 text-white'
                : 'border-2 border-green-400 bg-transparent text-green-500'
            }`}
          >
            Video
          </button>
          <button
            onClick={() => setActiveTab('Square')}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
              activeTab === 'Square'
                ? 'bg-green-400 text-white'
                : 'border-2 border-green-400 bg-transparent text-green-500'
            }`}
          >
            Square
          </button>

          {/* Search Icon */}
          <button className="ml-auto w-10 h-10 flex items-center justify-center">
            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Section Header */}
      <div className="absolute top-28 left-4 z-40">
        <h2 className="text-gray-800 text-2xl font-bold">Moments</h2>
      </div>

      <style>{`
        .moments-feed-container::-webkit-scrollbar {
          display: none;
          width: 0;
          height: 0;
        }
        .moments-feed-container {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

      {/* Content Feed - Hidden Scrollbar but Scrollable */}
      <div 
        className="moments-feed-container absolute top-44 left-4 right-4 bottom-20 z-30 overflow-y-scroll"
      >
        <div className="space-y-4 pb-4">
          {/* Post 1 */}
          <div className="bg-white rounded-2xl overflow-hidden shadow-lg">
            {/* Header */}
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full overflow-hidden bg-green-500">
                  <img src="/Rectangle 22.png" alt="Profile" className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="text-gray-800 text-sm font-semibold">dishi_007</p>
                  <div className="flex items-center gap-1">
                    <span className="text-red-500 text-sm">❤️</span>
                    <span className="text-yellow-500 text-sm">😊</span>
                  </div>
                </div>
              </div>
              <button>
                <svg className="w-6 h-6 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                </svg>
              </button>
            </div>

            {/* Content */}
            <div className="relative px-4 pb-4">
              <img 
                src="/img.png" 
                alt="Post content" 
                className="h-auto object-cover max-h-64 rounded-lg mx-auto"
                style={{ width: '60%', maxWidth: '250px' }}
              />
            </div>

            {/* Footer */}
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button className="w-6 h-6 text-red-500">
                  <svg fill="currentColor" viewBox="0 0 20 20">
                    <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" />
                  </svg>
                </button>
                <button className="w-6 h-6 text-gray-600">
                  <svg fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
                  </svg>
                </button>
                <button className="w-6 h-6 text-gray-600">
                  <svg fill="currentColor" viewBox="0 0 20 20">
                    <path d="M15 8a3 3 0 10-2.977-2.63l-4.94 2.47a3 3 0 100 4.319l4.94 2.47a3 3 0 10.832-1.664l-4.94-2.47a3.02 3.02 0 000-.629l4.94-2.47C13.456 7.68 14.19 8 15 8z" />
                  </svg>
                </button>
              </div>
              <p className="text-gray-500 text-xs">5 mins ago</p>
            </div>
          </div>

          {/* Post 2 */}
          <div className="bg-white rounded-2xl overflow-hidden shadow-lg">
            {/* Header */}
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full overflow-hidden bg-green-500">
                  <img src="/Rectangle 22.png" alt="Profile" className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="text-gray-800 text-sm font-semibold">dishi_007</p>
                  <div className="flex items-center gap-1">
                    <span className="text-red-500 text-sm">❤️</span>
                    <span className="text-yellow-500 text-sm">😊</span>
                  </div>
                </div>
              </div>
              <button>
                <svg className="w-6 h-6 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                </svg>
              </button>
            </div>

            {/* Caption */}
            <div className="px-4 pb-3">
              <p className="text-gray-800 text-sm">I'm Beachamtic and I'm happiest my toes in Sand.</p>
            </div>

            {/* Content - Two Images */}
            <div className="grid grid-cols-2 gap-1">
              <img 
                src="/img1.png" 
                alt="Beach photo 1" 
                className="w-full h-64 object-cover"
              />
              <div className="relative">
                <img 
                  src="/img2.png" 
                  alt="Beach photo 2" 
                  className="w-full h-64 object-cover"
                />
                <div className="absolute top-2 right-2 w-8 h-8 bg-black/50 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">+2</span>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button className="w-6 h-6 text-red-500">
                  <svg fill="currentColor" viewBox="0 0 20 20">
                    <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" />
                  </svg>
                </button>
                <button className="w-6 h-6 text-gray-600">
                  <svg fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
                  </svg>
                </button>
                <button className="w-6 h-6 text-gray-600">
                  <svg fill="currentColor" viewBox="0 0 20 20">
                    <path d="M15 8a3 3 0 10-2.977-2.63l-4.94 2.47a3 3 0 100 4.319l4.94 2.47a3 3 0 10.832-1.664l-4.94-2.47a3.02 3.02 0 000-.629l4.94-2.47C13.456 7.68 14.19 8 15 8z" />
                  </svg>
                </button>
              </div>
              <p className="text-gray-500 text-xs">5 mins ago</p>
            </div>
          </div>

          {/* Post 3 */}
          <div className="bg-white rounded-2xl overflow-hidden shadow-lg">
            {/* Header */}
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full overflow-hidden bg-green-500">
                  <img src="/Rectangle 22.png" alt="Profile" className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="text-gray-800 text-sm font-semibold">dishi_007</p>
                  <div className="flex items-center gap-1">
                    <span className="text-red-500 text-sm">❤️</span>
                    <span className="text-yellow-500 text-sm">😊</span>
                  </div>
                </div>
              </div>
              <button>
                <svg className="w-6 h-6 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                </svg>
              </button>
            </div>

            {/* Caption */}
            <div className="px-4 pb-3">
              <p className="text-gray-800 text-sm">I'm Beachamtic and I'm happiest my toes in Sand.</p>
            </div>

            {/* Content - Two Images */}
            <div className="grid grid-cols-2 gap-1">
              <img 
                src="/img3.png" 
                alt="Beach photo 3" 
                className="w-full h-64 object-cover"
              />
              <div className="relative">
                <img 
                  src="/img4.png" 
                  alt="Beach photo 4" 
                  className="w-full h-64 object-cover"
                />
                {/* Overlay Icons */}
                <div className="absolute top-2 left-2 flex gap-2">
                  <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z"></path>
                    </svg>
                  </div>
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd"></path>
                    </svg>
                  </div>
                  <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">🎨</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button className="w-6 h-6 text-red-500">
                  <svg fill="currentColor" viewBox="0 0 20 20">
                    <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" />
                  </svg>
                </button>
                <button className="w-6 h-6 text-gray-600">
                  <svg fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
                  </svg>
                </button>
                <button className="w-6 h-6 text-gray-600">
                  <svg fill="currentColor" viewBox="0 0 20 20">
                    <path d="M15 8a3 3 0 10-2.977-2.63l-4.94 2.47a3 3 0 100 4.319l4.94 2.47a3 3 0 10.832-1.664l-4.94-2.47a3.02 3.02 0 000-.629l4.94-2.47C13.456 7.68 14.19 8 15 8z" />
                  </svg>
                </button>
              </div>
              <p className="text-gray-500 text-xs">5 mins ago</p>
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

export default MomentsFeedPage
