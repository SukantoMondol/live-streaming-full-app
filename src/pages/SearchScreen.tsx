import React, { useState } from 'react'
import FooterBar from '../components/FooterBar'

interface SearchScreenProps {
  onNavigate?: (screen: string) => void
  onBack?: () => void
}

const SearchScreen: React.FC<SearchScreenProps> = ({ onNavigate, onBack: _onBack }) => {
  const [searchQuery, setSearchQuery] = useState('Arpit')

  const recentSearches = [
    'Arpit', 'Arpit02', 'Arpit02', 'Arpit02',
    'Arpit', 'Arpit02', 'Arpit02', 'Arpit02',
    'Arpit', 'Arpit02', 'Arpit02', 'Arpit02'
  ]

  const searchResults = [
    { userId: 1001 },
    { userId: 1002 },
    { userId: 1003 },
    { userId: 1004 },
    { userId: 1005 },
    { userId: 1006 }
  ]

  return (
    <div
      className="w-full min-h-screen flex flex-col relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #1a4d5c 0%, #4a2c5a 50%, #d45a5a 100%)'
      }}
    >
      {/* Header */}
      
      <div className="px-6 pb-4">
        {/* Search Bar */}
        <div className="flex items-center gap-3 mb-6">
          <div className="flex-1 bg-white/20 backdrop-blur rounded-2xl px-4 py-3 flex items-center gap-3">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search..."
              className="flex-1 bg-transparent text-white placeholder-white/70 focus:outline-none text-sm"
            />
          </div>
        </div>
      </div>

      {/* Recent Searches */}
      <div className="px-6 pb-4">
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold text-sm">Recent</h3>
            <button className="bg-green-400 text-gray-800 px-4 py-1 rounded-full text-xs font-semibold">
              Explore
            </button>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {recentSearches.map((search, index) => (
              <button
                key={index}
                className="bg-white/20 backdrop-blur rounded-xl px-3 py-2 text-white text-xs hover:bg-white/30 transition-colors text-center"
              >
                {search}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Search Results Grid */}
      <div className="flex-1 px-5 py-4 pb-32 overflow-y-auto">
        <div className="grid grid-cols-2 gap-4">
          {searchResults.map((user, index) => (
            <div
              key={index}
              className="bg-white/10 rounded-2xl overflow-hidden relative"
              style={{
                width: '189px',
                height: '219px'
              }}
            >
              <div className="w-full h-[178px] bg-gradient-to-br from-purple-500 to-pink-500">
                {/* Blurred image placeholder */}
                <div className="w-full h-full blur-sm bg-gray-800"></div>
              </div>
              <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex items-center gap-1">
                <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              </div>
              <div className="p-3">
                <p className="text-white font-semibold text-sm">User {index + 1}</p>
                <p className="text-white/70 text-xs">ID: {user.userId}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 z-50">
        <FooterBar onNavigate={onNavigate} />
      </div>
    </div>
  )
}

export default SearchScreen
