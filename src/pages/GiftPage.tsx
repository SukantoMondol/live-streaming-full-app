import React, { useState } from 'react'
import FooterBar from '../components/FooterBar'

interface GiftPageProps {
  onNavigate?: (screen: string) => void
  onBack?: () => void
}

const GiftPage: React.FC<GiftPageProps> = ({ onNavigate }) => {
  const [selectedGift, setSelectedGift] = useState('Goddess perfu..')
  const [selectedCategory, setSelectedCategory] = useState('Popular')
  const [quantity, _setQuantity] = useState(1)

  const giftCategories = ['Popular', 'Lucky', 'Events', 'Family', 'Cele']
  
  const gifts = [
    { name: 'Goddess perfu..', cost: '50', image: '🌸', selected: true },
    { name: 'Goddess Crown', cost: '50', image: '👑' },
    { name: 'Sapphire flowe..', cost: '100k', image: '💎' },
    { name: 'Golden Crystal...', cost: '50k', image: '👠' },
    { name: 'My Heart Will...', cost: '5M', image: '💍' },
    { name: 'Crystal diam...', cost: '1.5M', image: '🔮' },
    { name: 'apphire and d..', cost: '50', image: '🦋' },
    { name: 'Advanced Trea..', cost: '50', image: '💰' }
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
      {/* Streamer Info - Left */}
      <div className="absolute top-12 left-4 z-40">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full overflow-hidden bg-white">
            <img src="/Rectangle 22.png" alt="Streamer" className="w-full h-full object-cover" />
          </div>
          <div>
            <p className="text-white text-sm font-semibold">تعال هنا وأنا...</p>
            <div className="flex items-center gap-1">
              <span className="text-pink-400 text-xs">❤️</span>
              <span className="text-white text-xs">28118</span>
            </div>
          </div>
          <button className="w-8 h-8 bg-pink-500 rounded-full flex items-center justify-center">
            <span className="text-white text-sm font-bold">+</span>
          </button>
        </div>
      </div>

      {/* Viewer Info - Right */}
      <div className="absolute top-12 right-4 z-40">
        <div className="flex items-center gap-2">
          <div className="text-right">
            <div className="flex items-center gap-1 mb-1">
              <div className="w-6 h-6 rounded-full overflow-hidden">
                <img src="/Rectangle 22.png" alt="Viewer" className="w-full h-full object-cover" />
              </div>
              <span className="text-white text-xs">19.0k</span>
            </div>
            <div className="flex items-center gap-1 mb-1">
              <div className="w-6 h-6 rounded-full overflow-hidden">
                <img src="/Rectangle 22.png" alt="Viewer" className="w-full h-full object-cover" />
              </div>
              <span className="text-white text-xs">10.0k</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-6 h-6 rounded-full overflow-hidden">
                <img src="/Rectangle 22.png" alt="Viewer" className="w-full h-full object-cover" />
              </div>
              <span className="text-white text-xs">500</span>
            </div>
          </div>
          <div className="flex flex-col items-center gap-2">
            <span className="text-white text-sm">15</span>
            <div className="flex flex-col gap-1">
              <button className="w-6 h-6 bg-white/20 rounded flex items-center justify-center">
                <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 2L3 7v11h4v-6h6v6h4V7l-7-5z"/>
                </svg>
              </button>
              <button className="w-6 h-6 bg-white/20 rounded flex items-center justify-center">
                <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Level Indicator */}
      <div className="absolute top-32 right-4 z-40">
        <div className="bg-purple-600 rounded-lg p-2 text-center">
          <div className="text-white text-lg">🚀</div>
          <p className="text-white text-xs font-bold">LV3</p>
          <p className="text-white text-xs">30221/35000</p>
        </div>
      </div>

      {/* PK Battle Video */}
      <div className="absolute top-20 left-4 right-4 h-64 z-30">
        <div className="relative w-full h-full bg-gray-800 rounded-2xl overflow-hidden">
          {/* Left Streamer */}
          <div className="absolute left-0 top-0 w-1/2 h-full bg-teal-500">
            <div className="w-full h-full bg-gradient-to-br from-teal-400 to-blue-500 flex items-center justify-center">
              <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center">
                <span className="text-white text-2xl">👩</span>
              </div>
            </div>
          </div>

          {/* Right Streamer */}
          <div className="absolute right-0 top-0 w-1/2 h-full bg-purple-600">
            <div className="w-full h-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
              <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center">
                <span className="text-white text-2xl">👩</span>
              </div>
            </div>
          </div>

          {/* PK Logo */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
            <div className="bg-gradient-to-r from-orange-400 to-blue-400 rounded-full p-4">
              <div className="text-white text-2xl font-bold">PK</div>
              <div className="text-yellow-400 text-lg">👑</div>
            </div>
          </div>

          {/* Timer */}
          <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-black/50 rounded px-3 py-1">
            <span className="text-white text-sm font-bold">00.23</span>
          </div>

          {/* Streamer Name */}
          <div className="absolute bottom-4 right-4 bg-black/50 rounded px-2 py-1">
            <span className="text-white text-xs">Orange❤️...</span>
            <button className="ml-1 w-4 h-4 bg-pink-500 rounded-full flex items-center justify-center">
              <span className="text-white text-xs">+</span>
            </button>
          </div>
        </div>
      </div>

      {/* Gift Sending Overlay */}
      <div className="absolute bottom-0 left-0 right-0 bg-black/80 backdrop-blur-sm z-50">
        {/* Send to Header */}
        <div className="px-6 py-4">
          <p className="text-white text-lg font-semibold">Send to : Reya</p>
        </div>

        {/* Gift Categories */}
        <div className="px-6 pb-4">
          <div className="flex gap-6">
            {giftCategories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`text-sm font-medium pb-2 ${
                  selectedCategory === category 
                    ? 'text-white border-b-2 border-white' 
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
                    ? 'bg-gray-600' 
                    : 'bg-gray-700 hover:bg-gray-600'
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
            {[1, 2, 3, 4, 5].map((dot) => (
              <div
                key={dot}
                className={`w-2 h-2 rounded-full ${
                  dot === 1 ? 'bg-white' : 'bg-gray-500'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Bottom Action Bar */}
        <div className="px-6 pb-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-pink-400 text-sm">💎</span>
            <span className="text-white text-sm font-semibold">50 k</span>
          </div>
          
          <button className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg px-3 py-1 flex items-center gap-1">
            <span className="text-white text-xs">🎁</span>
              <span className="text-white text-xs">First Top-up Gifts &gt;</span>
          </button>
          
          <button className="bg-gray-600 rounded px-2 py-1">
            <span className="text-white text-xs">x{quantity}</span>
          </button>
          
          <button className="bg-purple-600 rounded-lg px-6 py-2">
            <span className="text-white text-sm font-semibold">Send</span>
          </button>
        </div>
      </div>

      {/* Footer Bar */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 z-40">
        <FooterBar onNavigate={onNavigate} />
      </div>
    </div>
  )
}

export default GiftPage
