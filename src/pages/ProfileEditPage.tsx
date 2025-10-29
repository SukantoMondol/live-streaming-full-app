import React, { useState } from 'react'

interface ProfileEditPageProps {
  onNavigate?: (screen: string) => void
  onBack?: () => void
}

const ProfileEditPage: React.FC<ProfileEditPageProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState('Profile')

  return (
    <div
      className="w-full min-h-screen flex flex-col relative overflow-hidden"
      style={{
        maxWidth: '430px',
        
        background: '#000000',
        margin: '0 auto'
      }}
    >
      {/* Header Background Image */}
      <div className="absolute top-0 left-0 right-0 h-80 z-10">
        <img 
          src="/Rectangle 22.png" 
          alt="Header Background" 
          className="w-full h-full object-cover"
        />
      </div>

      {/* Back Arrow */}
      <div className="absolute top-12 left-4 z-40">
        <button 
          onClick={() => onNavigate?.('profile')}
          className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center"
        >
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      </div>

      {/* Edit Icon */}
      <div className="absolute top-12 right-4 z-40">
        <button 
          onClick={() => onNavigate?.('edit-profile-form')}
          className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center"
        >
          <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
            <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
          </svg>
        </button>
      </div>

      {/* Profile Card Section */}
      <div className="absolute top-64 left-4 right-4 bottom-0 z-30">
        <div 
          className="h-full rounded-t-3xl p-6"
          style={{
            background: 'linear-gradient(135deg, #E9D5FF 0%, #FCE7F3 100%)'
          }}
        >
          {/* Profile Picture */}
          <div className="flex justify-center -mt-16 mb-4">
            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-lg">
              <img src="/Rectangle 22.png" alt="Profile" className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Name */}
          <div className="text-center mb-4">
            <h1 className="text-2xl font-bold text-black">Wamiqa Jain</h1>
          </div>

          {/* ID and Location */}
          <div className="flex justify-center items-center gap-2 mb-4">
            <span className="text-black text-sm">ID: 7205322</span>
            <button className="w-4 h-4">
              <svg className="w-full h-full text-gray-500" fill="currentColor" viewBox="0 0 20 20">
                <path d="M8 2a1 1 0 000 2h2a1 1 0 100-2H8zM3 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v6h-4.586l1.293-1.293a1 1 0 00-1.414-1.414l-3 3a1 1 0 000 1.414l3 3a1 1 0 001.414-1.414L10.414 13H15v3a2 2 0 01-2 2H5a2 2 0 01-2-2V5z" />
              </svg>
            </button>
            <svg className="w-4 h-4 text-red-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
            </svg>
            <span className="text-black text-sm">India</span>
            <svg className="w-4 h-4 text-pink-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
            </svg>
          </div>

          {/* Badges */}
          <div className="flex justify-center gap-2 mb-6">
            <div className="bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
              LV 21
            </div>
            <div className="bg-gray-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
              11
            </div>
            <div className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
              VIP4
            </div>
          </div>

          {/* Medal Wall */}
          <div className="bg-gray-600/80 backdrop-blur-sm rounded-xl p-4 mb-4">
            <div className="flex items-center justify-between">
              <span className="text-white text-sm font-medium">Medal Wall :</span>
              <div className="flex gap-2">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">🏅</span>
                </div>
                <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">🏆</span>
                </div>
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                  <span className="text-gray-700 text-xs">🥇</span>
                </div>
              </div>
            </div>
          </div>

          {/* Fans Ranking List */}
          <div className="bg-blue-200 rounded-xl p-4 mb-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-800 text-sm font-semibold">Fans Ranking List</p>
                <p className="text-blue-600 text-xs">Top 3 weekly contributors</p>
              </div>
              <div className="flex gap-1">
                <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">👑</span>
                </div>
                <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">👑</span>
                </div>
                <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">👑</span>
                </div>
              </div>
            </div>
          </div>

          {/* Tab Buttons */}
          <div className="flex gap-2 mb-6">
            <button
              onClick={() => setActiveTab('Profile')}
              className={`flex-1 py-2 px-4 rounded-full text-sm font-medium transition-all ${
                activeTab === 'Profile'
                  ? 'bg-pink-200 text-black'
                  : 'bg-gray-300 text-black'
              }`}
            >
              Profile
            </button>
            <button
              onClick={() => setActiveTab('Moments')}
              className={`flex-1 py-2 px-4 rounded-full text-sm font-medium transition-all ${
                activeTab === 'Moments'
                  ? 'bg-pink-200 text-black'
                  : 'bg-gray-300 text-black'
              }`}
            >
              Moments
            </button>
          </div>

          {/* Bottom Buttons */}
          <div className="flex gap-3">
            <button className="flex-1 py-3 rounded-full text-white font-semibold"
              style={{
                background: 'linear-gradient(90deg, #8B5CF6 0%, #EC4899 100%)'
              }}
            >
              Follow
            </button>
            <button className="w-12 h-12 bg-green-400 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProfileEditPage
