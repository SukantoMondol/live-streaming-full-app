import React, { useState } from 'react'
import FooterBar from '../components/FooterBar'

interface AudioPartyRoomPageProps {
  onNavigate?: (screen: string) => void
  onBack?: () => void
}

const AudioPartyRoomPage: React.FC<AudioPartyRoomPageProps> = ({ onNavigate }) => {
  const [selectedGift, setSelectedGift] = useState('Sapphire Crown')
  const [selectedCategory, setSelectedCategory] = useState('Popular')
  const [quantity, _setQuantity] = useState(1)

  const giftCategories = ['Popular', 'Interest', 'Festival', 'Celebrity', 'Roma']
  
  const gifts = [
    { name: 'Sapphire Crown', cost: 100, image: '👑' },
    { name: 'Gold Wing Crest', cost: 200, image: '🦅' },
    { name: 'Golden Arrow', cost: 400, image: '🏹' },
    { name: 'Swan Lake Couple', cost: 500, image: '🦢' },
    { name: 'Diamond Ring', cost: 50, image: '💍' },
    { name: 'Trumpet', cost: 600, image: '🎺' },
    { name: 'Jewel Crown', cost: 1000, image: '💎' },
    { name: 'Love Gift Box', cost: 500, image: '💝' },
    { name: 'Castle', cost: 700, image: '🏰' },
    { name: 'Hand-held rice', cost: 600, image: '🌾' },
    { name: 'Lollipop', cost: 300, image: '🍭' },
    { name: 'Donut', cost: 200, image: '🍩' }
  ]

  return (
    <div
      className="w-full min-h-screen flex flex-col relative overflow-hidden"
      style={{
        maxWidth: '430px',
        
        background: '#000000',
        margin: '0 auto'
      }}
    >
      {/* Background with geometric pattern */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(180deg, #1A2B4D 0%, #0A1B3D 100%)',
          backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.03) 10px, rgba(255,255,255,0.03) 20px)'
        }}
      >
        {/* V-shaped geometric patterns */}
        <div className="absolute top-20 left-10 w-20 h-20 opacity-10">
          <svg viewBox="0 0 100 100" fill="none">
            <path d="M50 10 L90 90 L10 90 Z" stroke="white" strokeWidth="1"/>
          </svg>
        </div>
        <div className="absolute top-40 right-10 w-16 h-16 opacity-10">
          <svg viewBox="0 0 100 100" fill="none">
            <path d="M50 10 L90 90 L10 90 Z" stroke="white" strokeWidth="1"/>
          </svg>
        </div>
        <div className="absolute bottom-40 left-20 w-24 h-24 opacity-10">
          <svg viewBox="0 0 100 100" fill="none">
            <path d="M50 10 L90 90 L10 90 Z" stroke="white" strokeWidth="1"/>
          </svg>
        </div>
      </div>

      {/* Host Info and Controls */}
      <div className="absolute top-12 left-4 right-4 z-40">
        <div className="flex items-center justify-between">
          {/* Left Side - Host Info */}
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
          </div>

          {/* Right Side - Viewer Counts */}
          <div className="flex items-center gap-2">
            <div className="text-center">
              <div className="w-8 h-8 rounded-full overflow-hidden mb-1">
                <img src="/Rectangle 22.png" alt="Viewer" className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="text-center">
              <div className="w-8 h-8 rounded-full overflow-hidden mb-1">
                <img src="/Rectangle 22.png" alt="Viewer" className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="text-center">
              <div className="w-8 h-8 rounded-full overflow-hidden mb-1">
                <img src="/Rectangle 22.png" alt="Viewer" className="w-full h-full object-cover" />
              </div>
            </div>
            <span className="text-white text-sm">+98</span>
            <button 
              onClick={() => onNavigate?.('home')}
              className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center"
            >
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Earnings Display */}
        <div className="mt-3 flex justify-center">
          <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full px-6 py-2 flex items-center gap-2">
            <span className="text-white text-lg">🪙</span>
            <span className="text-white font-bold text-sm">$ 100.10 k</span>
          </div>
        </div>
      </div>

      {/* Main Audio Seats Section */}
      <div className="absolute top-40 left-4 right-4 z-30">
        {/* Main Host Seats */}
        <div className="flex items-center justify-center gap-8 mb-6">
          {/* Left Host - ضياء */}
          <div className="text-center">
            <div 
              className="w-28 h-28 rounded-full overflow-hidden p-1"
              style={{
                background: 'linear-gradient(135deg, #FF8C42 0%, #FF42A5 50%, #8A2BE2 100%)',
                boxShadow: '0 0 20px rgba(255, 66, 165, 0.8)'
              }}
            >
              <img src="/Rectangle 22.png" alt="ضياء" className="w-full h-full object-cover rounded-full" />
            </div>
            <p className="text-white text-sm font-semibold mt-2">ضياء</p>
            <p className="text-gray-300 text-xs">سميرة</p>
          </div>

          {/* Audio Connection Line */}
          <div className="flex items-center">
            <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
              </svg>
            </div>
          </div>

          {/* Right Host - عائشة */}
          <div className="text-center">
            <div 
              className="w-28 h-28 rounded-full overflow-hidden p-1"
              style={{
                background: 'linear-gradient(135deg, #42A5FF 0%, #8A2BE2 100%)',
                boxShadow: '0 0 20px rgba(66, 165, 255, 0.8)'
              }}
            >
              <img src="/Rectangle 22.png" alt="عائشة" className="w-full h-full object-cover rounded-full" />
            </div>
            <p className="text-white text-sm font-semibold mt-2">عائشة</p>
            <p className="text-gray-300 text-xs">أمينة</p>
          </div>
        </div>

        {/* Participant Seats Grid */}
        <div className="grid grid-cols-4 gap-3 mb-4">
          {/* Row 1 */}
          <div className="text-center">
            <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-green-400 bg-gradient-to-br from-green-300 to-green-500 p-1">
              <img src="/Rectangle 22.png" alt="ضحى" className="w-full h-full object-cover rounded-full" />
              <div className="absolute bottom-0 right-0 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs">🎤</span>
              </div>
            </div>
            <p className="text-white text-xs mt-1">ضحى</p>
            <div className="flex items-center justify-center gap-1">
              <span className="text-yellow-400 text-xs">🪙</span>
              <span className="text-white text-xs">0</span>
            </div>
          </div>

          <div className="text-center">
            <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-yellow-400 bg-gradient-to-br from-yellow-300 to-orange-400 p-1">
              <img src="/Rectangle 22.png" alt="Meet Bros" className="w-full h-full object-cover rounded-full" />
              <div className="absolute bottom-0 right-0 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs">🎤</span>
              </div>
            </div>
            <p className="text-white text-xs mt-1">Meet Bros</p>
            <div className="flex items-center justify-center gap-1">
              <span className="text-yellow-400 text-xs">🪙</span>
              <span className="text-white text-xs">0</span>
            </div>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-gray-600 rounded-full flex items-center justify-center border-2 border-blue-400">
              <span className="text-white text-lg">🎤</span>
            </div>
            <p className="text-white text-xs mt-1">6</p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-gray-600 rounded-full flex items-center justify-center border-2 border-blue-400">
              <span className="text-white text-lg">🎤</span>
            </div>
            <p className="text-white text-xs mt-1">7</p>
          </div>

          {/* Row 2 */}
          <div className="text-center">
            <div className="w-16 h-16 bg-gray-600 rounded-full flex items-center justify-center border-2 border-blue-400">
              <span className="text-white text-lg">🎤</span>
            </div>
            <p className="text-white text-xs mt-1">8</p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-gray-600 rounded-full flex items-center justify-center border-2 border-blue-400">
              <span className="text-white text-lg">🎤</span>
            </div>
            <p className="text-white text-xs mt-1">7</p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-gray-600 rounded-full flex items-center justify-center border-2 border-blue-400">
              <span className="text-white text-lg">🎤</span>
            </div>
            <p className="text-white text-xs mt-1">10</p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-gray-600 rounded-full flex items-center justify-center border-2 border-blue-400">
              <span className="text-white text-lg">🎤</span>
            </div>
            <p className="text-white text-xs mt-1">9</p>
          </div>
        </div>
      </div>

      {/* Gift Selection Overlay */}
      <div className="absolute bottom-0 left-0 right-0 bg-black/80 backdrop-blur-md z-50">
        {/* Send to Header */}
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <p className="text-white text-lg font-semibold">Send to :Reya</p>
              <div className="flex -space-x-1">
                <div className="w-6 h-6 rounded-full border border-white overflow-hidden">
                  <img src="/Rectangle 22.png" alt="Friend 1" className="w-full h-full object-cover" />
                </div>
                <div className="w-6 h-6 rounded-full border border-white overflow-hidden">
                  <img src="/Rectangle 22.png" alt="Friend 2" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
            <button className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-full px-4 py-2">
              <span className="text-white text-sm font-semibold">All</span>
            </button>
          </div>
        </div>

        {/* Gift Categories */}
        <div className="px-6 pb-4">
          <div className="flex gap-6 overflow-x-auto">
            {giftCategories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`text-sm font-medium pb-2 whitespace-nowrap ${
                  selectedCategory === category 
                    ? 'text-white border-b-2 border-pink-500' 
                    : 'text-gray-400'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Gift Grid */}
        <div className="px-6 pb-4">
          <div className="grid grid-cols-4 gap-3">
            {gifts.map((gift, index) => (
              <button
                key={index}
                onClick={() => setSelectedGift(gift.name)}
                className={`p-3 rounded-xl text-center transition-colors ${
                  selectedGift === gift.name 
                    ? 'bg-white/20 border border-pink-500' 
                    : 'bg-gray-700/50 hover:bg-gray-600/50'
                }`}
              >
                <div className="text-3xl mb-2">{gift.image}</div>
                <p className="text-white text-xs mb-1">{gift.name}</p>
                <div className="flex items-center justify-center gap-1">
                  <span className="text-pink-400 text-xs">💎</span>
                  <span className="text-pink-400 text-xs">{gift.cost}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Pagination */}
        <div className="px-6 pb-4">
          <div className="flex justify-center gap-2">
            {[1, 2, 3].map((dot) => (
              <div
                key={dot}
                className={`w-2 h-2 rounded-full ${
                  dot === 2 ? 'bg-white' : 'bg-gray-500'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Bottom Action Bar */}
        <div className="px-6 pb-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-pink-400 text-sm">💎</span>
            <span className="text-white text-sm font-semibold">100.1 k</span>
          </div>
          
          <button className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg px-3 py-1 flex items-center gap-1">
            <span className="text-white text-xs">🎁</span>
            <span className="text-white text-xs">First Top-up Gifts &gt;</span>
          </button>
          
          <button className="bg-gray-600 rounded px-2 py-1">
            <span className="text-white text-xs">x{quantity}</span>
          </button>
          
          <button className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg px-6 py-2">
            <span className="text-white text-sm font-semibold">Send</span>
          </button>
        </div>
      </div>

      {/* Footer Bar */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 z-60">
        <FooterBar onNavigate={onNavigate} />
      </div>
    </div>
  )
}

export default AudioPartyRoomPage
