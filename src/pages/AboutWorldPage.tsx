import React from 'react'
import FooterBar from '../components/FooterBar'

interface AboutWorldPageProps {
  onNavigate?: (screen: string) => void
  onBack?: () => void
}

const AboutWorldPage: React.FC<AboutWorldPageProps> = ({ onNavigate, onBack }) => {
  return (
    <div
      className="w-full min-h-screen flex flex-col relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #E9D5FF 0%, #FCE7F3 100%)'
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
          <h1 className="text-xl font-bold text-black">About World</h1>
          <div className="w-8"></div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-6 pb-20 overflow-y-auto">
        {/* About World Content */}
        <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 shadow-sm">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">World Live</h2>
            <p className="text-gray-600">Version 5.2.392.1128</p>
          </div>
          
          <div className="space-y-4">
            <div className="text-center">
              <p className="text-gray-700 text-sm leading-relaxed">
                World Live is a revolutionary live streaming platform that brings people together from around the world. 
                Experience the magic of real-time connections, entertainment, and community building.
              </p>
            </div>
            
            <div className="border-t border-gray-200 pt-4">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Features</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Live streaming and video calls</li>
                <li>• Interactive games and entertainment</li>
                <li>• Virtual gifts and rewards</li>
                <li>• Multi-language support</li>
                <li>• Global community connections</li>
              </ul>
            </div>
            
            <div className="border-t border-gray-200 pt-4">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Contact Us</h3>
              <div className="space-y-2 text-sm text-gray-600">
                <p>Email: support@worldlive.com</p>
                <p>Website: www.worldlive.com</p>
                <p>Customer Service: 24/7 Available</p>
              </div>
            </div>
          </div>
        </div>

        {/* Policy Links */}
        <div className="mt-6 bg-white/60 backdrop-blur-sm rounded-xl overflow-hidden shadow-sm">
          <div className="px-4 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <p className="text-gray-800 font-medium">Privacy Policy</p>
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
          
          <div className="px-4 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <p className="text-gray-800 font-medium">Terms of Service</p>
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
          
          <div className="px-4 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <p className="text-gray-800 font-medium">Live Agreement</p>
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
          
          <div className="px-4 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <p className="text-gray-800 font-medium">User Recharge Agreement</p>
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
          
          <div className="px-4 py-4">
            <div className="flex items-center justify-between">
              <p className="text-gray-800 font-medium">No Child Endangerment Policy</p>
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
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

export default AboutWorldPage

