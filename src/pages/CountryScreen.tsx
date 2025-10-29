import React, { useState } from 'react'
import FooterBar from '../components/FooterBar'

interface CountryScreenProps {
  onNavigate?: (screen: string) => void
  onBack?: () => void
}

const CountryScreen: React.FC<CountryScreenProps> = ({ onNavigate, onBack: _onBack }) => {
  const [_activeTab, setActiveTab] = useState('Explore')

  const recentCountries = ['Afghanistan', 'Albania', 'Algeria', 'India']
  const countryList = ['Afghanistan', 'Philippines', 'Algeria', 'India']

  return (
    <div
      className="w-full min-h-screen flex flex-col relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #1a4d5c 0%, #4a2c5a 50%, #d45a5a 100%)'
      }}
    >
      {/* Header */}
      
      <div className="px-6 pb-4">
        <div className="flex space-x-2">
          {['Recent', 'Follow', 'Popular', 'Explore'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1 rounded-lg text-sm font-medium ${
                tab === 'Explore'
                  ? 'bg-green-500 text-white'
                  : 'bg-white/20 text-white/70'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-6 pb-32 overflow-y-auto">
        {/* Recent Countries */}
        <div className="mb-6">
          <h3 className="text-white font-semibold text-sm mb-3">Recent</h3>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {recentCountries.map((country) => (
              <button
                key={country}
                className="bg-white/20 backdrop-blur rounded-full px-4 py-2 flex items-center gap-2 whitespace-nowrap"
              >
                <span className="text-lg">
                  {country === 'Afghanistan' && '🇦🇫'}
                  {country === 'Albania' && '🇦🇱'}
                  {country === 'Algeria' && '🇩🇿'}
                  {country === 'India' && '🇮🇳'}
                </span>
                <span className="text-white text-sm">{country}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Country List */}
        <div className="mb-6">
          <h3 className="text-white font-semibold text-sm mb-3">Country list</h3>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {countryList.map((country) => (
              <button
                key={country}
                className="bg-white/20 backdrop-blur rounded-full px-4 py-2 flex items-center gap-2 whitespace-nowrap"
              >
                <span className="text-lg">
                  {country === 'Afghanistan' && '🇦🇫'}
                  {country === 'Philippines' && '🇵🇭'}
                  {country === 'Algeria' && '🇩🇿'}
                  {country === 'India' && '🇮🇳'}
                </span>
                <span className="text-white text-sm">{country}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="bg-white/10 rounded-2xl overflow-hidden"
              style={{
                width: '189px',
                height: '219px'
              }}
            >
              <div className="w-full h-[178px] bg-white/20 blur-sm relative">
                {/* Placeholder for blurred image */}
                <div className="w-full h-full bg-gradient-to-br from-purple-500 to-pink-500 opacity-30"></div>
              </div>
              <div className="p-3">
                <p className="text-white font-semibold text-sm truncate">
                  {index === 0 ? 'Himanshi Khurana' : index === 1 ? 'Kaanch' : `User ${index + 1}`}
                </p>
                <div className="flex items-center gap-1 mt-1">
                  <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </div>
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

export default CountryScreen
