import React, { useState } from 'react'
import FooterBar from '../components/FooterBar'

interface SettingsPageProps {
  onNavigate?: (screen: string) => void
  onBack?: () => void
}

const SettingsPage: React.FC<SettingsPageProps> = ({ onNavigate, onBack }) => {
  const [pictureInPictureEnabled, setPictureInPictureEnabled] = useState(true)

  const handleLogOut = () => {
    // Handle logout logic here
    console.log('Logging out...')
    onNavigate?.('home')
  }

  return (
    <div
      className="w-full min-h-screen flex flex-col relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #E8F8F0 0%, #F5E8FF 100%)'
      }}
    >
      {/* Header */}
      <div 
        className="relative z-40 pt-12 pb-4 px-6"
        style={{
          background: 'linear-gradient(90deg, #E9D5FF 0%, #FCE7F3 100%)'
        }}
      >
        <div className="flex items-center justify-between">
          <button
            onClick={onBack}
            className="w-8 h-8 flex items-center justify-center"
          >
            <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 className="text-xl font-bold text-black">Settings</h1>
          <div className="w-8"></div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-6 pb-20 overflow-y-auto">
        {/* Settings List */}
        <div className="bg-white/60 backdrop-blur-sm rounded-xl overflow-hidden shadow-sm">
          
          {/* Account and Security */}
          <div className="px-4 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-800 font-medium">Account and security</p>
                <p className="text-red-500 text-sm mt-1 ml-2">Security level: Low</p>
              </div>
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>

          {/* Security Password */}
          <div className="px-4 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <p className="text-gray-800 font-medium">Security Password</p>
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>

          {/* Language Setting */}
          <div className="px-4 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <p className="text-gray-800 font-medium">Language Setting</p>
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>

          {/* Blacklist */}
          <div className="px-4 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <p className="text-gray-800 font-medium">Blacklist</p>
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>

          {/* Out-of-app Picture-in-Picture */}
          <div className="px-4 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <p className="text-gray-800 font-medium">Out-of-app Picture-in-Picture</p>
              <button
                onClick={() => setPictureInPictureEnabled(!pictureInPictureEnabled)}
                className={`relative w-12 h-6 rounded-full transition-colors ${
                  pictureInPictureEnabled ? 'bg-blue-500' : 'bg-gray-300'
                }`}
              >
                <div
                  className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
                    pictureInPictureEnabled ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Version */}
          <div className="px-4 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <p className="text-gray-800 font-medium">Version</p>
              <div className="flex items-center gap-2">
                <span className="text-gray-500 text-sm">5.2.392.1128</span>
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </div>

          {/* Rate for World */}
          <div className="px-4 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <p className="text-gray-800 font-medium">Rate for World</p>
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>

          {/* Clear Cache */}
          <div className="px-4 py-4">
            <div className="flex items-center justify-between">
              <p className="text-gray-800 font-medium">Clear Cache</p>
              <div className="flex items-center gap-2">
                <span className="text-gray-500 text-sm">177.95M</span>
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Log Out Button */}
        <div className="mt-8 px-6">
          <button
            onClick={handleLogOut}
            className="w-full bg-gray-200 rounded-xl py-4 shadow-sm hover:bg-gray-300 transition-colors"
          >
            <span className="text-red-500 font-semibold text-lg">Log Out</span>
          </button>
        </div>
      </div>

      {/* Footer Bar */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 z-50">
        <FooterBar onNavigate={onNavigate} />
      </div>
    </div>
  )
}

export default SettingsPage
