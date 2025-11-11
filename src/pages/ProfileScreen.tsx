import React from 'react'
import FooterBar from '../components/FooterBar'

interface ProfileScreenProps {
  onNavigate?: (screen: string) => void
  onBack?: () => void
}

const ProfileScreen: React.FC<ProfileScreenProps> = ({ onNavigate }) => {
  const features = [
    // First Grid (2x4)
    { icon: '📱', label: 'Recharge', color: 'bg-blue-500', navigate: 'recharge' },
    { icon: '✅', label: 'Verification', color: 'bg-green-500', navigate: 'authentication' },
    { icon: '🏅', label: 'Reward', color: 'bg-yellow-500', navigate: 'rewards' },
    { icon: '🛍️', label: 'Shop', color: 'bg-red-500', navigate: 'shop' },
    { icon: '🎒', label: 'Backpack', color: 'bg-orange-500' },
    { icon: '📋', label: 'Ranking List', color: 'bg-blue-500', navigate: 'leaderboard' },
    { icon: '🎮', label: 'Game', color: 'bg-gray-500' },
    { icon: 'VIP', label: 'VIP', color: 'bg-black text-yellow-400', navigate: 'vip' },
    
    // Second Grid (1x4)
    { icon: '📞', label: 'Call Management', color: 'bg-blue-500', navigate: 'call-management' },
    { icon: '🏢', label: 'My Agency', color: 'bg-blue-500', navigate: 'agency' },
    { icon: '💰', label: 'Wallet', color: 'bg-yellow-500', navigate: 'wallet' },
    { icon: '☁️', label: 'Live Data', color: 'bg-blue-500', navigate: 'live-data' },
    
    // Third Grid (2x3 + 1 below)
    { icon: '🏢', label: 'Agency Management', color: 'bg-blue-500', navigate: 'agency-management' },
    { icon: '📈', label: 'Add Host', color: 'bg-blue-500', navigate: 'add-host' },
    { icon: '👤', label: 'Invite Agent', color: 'bg-red-500', navigate: 'invite-friends' },
    
    // Official Support (centered below third grid)
    { icon: '🎧', label: 'Official Support', color: 'bg-yellow-500', navigate: 'customer-service' },
    
    // Fourth Grid (1x2)
    { icon: '🪙', label: 'Coin Grab', color: 'bg-yellow-500', navigate: 'coin-grab' },
    { icon: '📊', label: 'Diamond Trading', color: 'bg-orange-500', navigate: 'diamond-trading' },
    
    // Fifth Grid (2x3)
    { icon: '📊', label: 'Level', color: 'bg-blue-500', navigate: 'rich-level' },
    { icon: '🛠️', label: 'Customer Service', color: 'bg-red-500', navigate: 'customer-service' },
    { icon: '⚙️', label: 'Setting', color: 'bg-gray-500', navigate: 'settings' },
    { icon: 'ℹ️', label: 'About World Live', color: 'bg-red-500', navigate: 'about-rio' },
    { icon: '👤', label: 'Invite user', color: 'bg-red-500', navigate: 'invite-friends' },
    { icon: '✨', label: 'Beauty Filter', color: 'bg-blue-500' },
  ]

  return (
    <div
      className="w-full min-h-screen flex flex-col relative overflow-hidden"
      style={{
        background: 'linear-gradient(90deg, #E8F8F0 0%, #F5E8FF 50%)'
      }}
    >

      {/* Main Content */}
      <div className="flex-1 px-6 pt-12 pb-20 overflow-y-auto">
        {/* Profile Section */}
        <div className="text-center mb-6 relative">
          {/* Profile Picture */}
          <div className="relative w-24 h-24 bg-white rounded-full mx-auto mb-3 flex items-center justify-center shadow-lg">
            <img 
              src="/Rectangle 22.png" 
              alt="Profile" 
              className="w-20 h-20 rounded-full object-cover"
            />
            {/* Edit Icon */}
            <button
              onClick={() => onNavigate?.('profile-edit')}
              className="absolute -right-1 -top-1 w-8 h-8 bg-purple-300 rounded-full flex items-center justify-center shadow-md hover:bg-purple-400 transition-colors"
            >
              <svg className="w-4 h-4 text-purple-700" fill="currentColor" viewBox="0 0 20 20">
                <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
              </svg>
            </button>
          </div>
          
          {/* User Name */}
          <h2 className="text-black text-xl font-bold mb-2">Wamiqa Jain</h2>
          
          {/* Badges */}
          <div className="flex justify-center gap-2 mb-3">
            <div className="bg-purple-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
              <span>👑</span>
              <span>V 21</span>
            </div>
            <div className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
              <span>🛡️</span>
              <span>11</span>
            </div>
            <div className="bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
              <span>⭐</span>
              <span>VIP4</span>
            </div>
          </div>
          
          {/* User ID */}
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="text-gray-600 text-sm">ID: 6523847</span>
            <svg className="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M8 3a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1z" />
              <path d="M6 3a2 2 0 00-2 2v11a2 2 0 002 2h8a2 2 0 002-2V5a2 2 0 00-2-2 3 3 0 01-3 3H9a3 3 0 01-3-3z" />
            </svg>
          </div>
          
          {/* Stats */}
          <div className="flex justify-center gap-8 mb-6">
            <div className="text-center">
              <p className="text-black text-lg font-bold">0</p>
              <p className="text-gray-600 text-xs">Friend</p>
            </div>
            <div className="text-center">
              <p className="text-black text-lg font-bold">303</p>
              <p className="text-gray-600 text-xs">Followings</p>
            </div>
            <div className="text-center">
              <p className="text-black text-lg font-bold">0</p>
              <p className="text-gray-600 text-xs">Followers</p>
            </div>
          </div>
        </div>

        {/* Currency Cards */}
        <div className="flex gap-3 mb-6">
          <div className="flex-1 bg-green-100 rounded-xl p-4 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-200 rounded-full flex items-center justify-center">
                <span className="text-blue-600 text-lg">💎</span>
              </div>
              <div>
                <p className="text-gray-600 text-xs">Diamonds</p>
                <p className="text-black text-lg font-bold">10,000,00</p>
              </div>
            </div>
          </div>
          <div className="flex-1 bg-yellow-100 rounded-xl p-4 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-yellow-200 rounded-full flex items-center justify-center">
                <span className="text-yellow-600 text-lg">🪙</span>
              </div>
              <div>
                <p className="text-gray-600 text-xs">Coin</p>
                <p className="text-black text-lg font-bold">20,000</p>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Grids */}
        <div className="space-y-4">
          {/* First Grid (2x4) */}
          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 shadow-sm">
            <div className="grid grid-cols-4 gap-3">
              {features.slice(0, 8).map((feature, index) => (
                <button 
                  key={index} 
                  onClick={() => feature.navigate && onNavigate?.(feature.navigate)}
                  className="flex flex-col items-center hover:bg-white/20 rounded-lg p-2 transition-colors"
                >
                  <div className={`w-10 h-10 ${feature.color} rounded-full flex items-center justify-center mb-2`}>
                    <span className="text-white text-lg">{feature.icon}</span>
                  </div>
                  <p className="text-xs text-gray-700 text-center">{feature.label}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Second Grid (1x4) */}
          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 shadow-sm">
            <div className="grid grid-cols-4 gap-3">
              {features.slice(8, 12).map((feature, index) => (
                <button 
                  key={index} 
                  onClick={() => feature.navigate && onNavigate?.(feature.navigate)}
                  className="flex flex-col items-center hover:bg-white/20 rounded-lg p-2 transition-colors"
                >
                  <div className={`w-10 h-10 ${feature.color} rounded-full flex items-center justify-center mb-2`}>
                    <span className="text-white text-lg">{feature.icon}</span>
                  </div>
                  <p className="text-xs text-gray-700 text-center">{feature.label}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Third Grid (2x3 + 1 below) */}
          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 shadow-sm">
            <div className="grid grid-cols-3 gap-3 mb-3">
              {features.slice(12, 15).map((feature, index) => (
                <button 
                  key={index} 
                  onClick={() => feature.navigate && onNavigate?.(feature.navigate)}
                  className="flex flex-col items-center hover:bg-white/20 rounded-lg p-2 transition-colors"
                >
                  <div className={`w-10 h-10 ${feature.color} rounded-full flex items-center justify-center mb-2`}>
                    <span className="text-white text-lg">{feature.icon}</span>
                  </div>
                  <p className="text-xs text-gray-700 text-center">{feature.label}</p>
                </button>
              ))}
            </div>
            <div className="flex justify-center">
              <button 
                onClick={() => features[15].navigate && onNavigate?.(features[15].navigate)}
                className="flex flex-col items-center hover:bg-white/20 rounded-lg p-2 transition-colors"
              >
                <div className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center mb-2">
                  <span className="text-white text-lg">{features[15].icon}</span>
                </div>
                <p className="text-xs text-gray-700 text-center">{features[15].label}</p>
              </button>
            </div>
          </div>

          {/* Fourth Grid (1x2) */}
          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 shadow-sm">
            <div className="grid grid-cols-2 gap-3">
              {features.slice(16, 18).map((feature, index) => (
                <button 
                  key={index} 
                  onClick={() => feature.navigate && onNavigate?.(feature.navigate)}
                  className="flex flex-col items-center hover:bg-white/20 rounded-lg p-2 transition-colors"
                >
                  <div className={`w-10 h-10 ${feature.color} rounded-full flex items-center justify-center mb-2`}>
                    <span className="text-white text-lg">{feature.icon}</span>
                  </div>
                  <p className="text-xs text-gray-700 text-center">{feature.label}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Fifth Grid (2x3) */}
          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 shadow-sm">
            <div className="grid grid-cols-3 gap-3">
              {features.slice(18, 24).map((feature, index) => (
                <button 
                  key={index} 
                  onClick={() => feature.navigate && onNavigate?.(feature.navigate)}
                  className="flex flex-col items-center hover:bg-white/20 rounded-lg p-2 transition-colors"
                >
                  <div className={`w-10 h-10 ${feature.color} rounded-full flex items-center justify-center mb-2`}>
                    <span className="text-white text-lg">{feature.icon}</span>
                  </div>
                  <p className="text-xs text-gray-700 text-center">{feature.label}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <FooterBar onNavigate={onNavigate} />
    </div>
  )
}

export default ProfileScreen