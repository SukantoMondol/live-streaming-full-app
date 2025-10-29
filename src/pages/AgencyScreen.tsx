import React from 'react'
import FooterBar from '../components/FooterBar'

interface AgencyScreenProps {
  onNavigate?: (screen: string) => void
  onBack?: () => void
}

const AgencyScreen: React.FC<AgencyScreenProps> = ({ onNavigate, onBack }) => {
  return (
    <div
      className="w-full min-h-screen flex flex-col relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #E8F8F0 0%, #F5E8FF 100%)'
      }}
    >
      {/* Header */}
      <div className="relative z-40 pt-12 pb-4 px-6">
        <div className="flex items-center justify-between">
          <button
            onClick={onBack}
            className="w-8 h-8 flex items-center justify-center"
          >
            <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 className="text-xl font-bold text-black">Agency</h1>
          <div className="w-8"></div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-6 pb-20 overflow-y-auto">
        {/* First Button - Become a agent */}
        <div className="flex justify-center mb-8">
          <button
            onClick={() => onNavigate?.('agent-info')}
            className="relative flex flex-col items-center justify-center"
            style={{
              width: '332px',
              height: '183.5px',
              borderRadius: '32px',
              border: '2px solid rgba(0,0,0,0.1)',
              background: 'linear-gradient(252.01deg, #68FF7F 15.39%, #FFB300 77.13%)',
              opacity: 1
            }}
          >
            {/* Crown Icon */}
            <div className="absolute -top-3 z-10">
              <svg className="w-8 h-8 text-yellow-500" fill="currentColor" viewBox="0 0 24 24">
                <path d="M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5zm2.7-2h8.6l.9-5.4L12 8.5 6.8 8.6l.9 5.4z"/>
              </svg>
            </div>
            
            {/* Button Text */}
            <div className="flex-1 flex items-center justify-center pt-4">
              <span className="text-black font-semibold text-lg">Become a agent</span>
            </div>
          </button>
        </div>

        {/* Second Button - Join Agency */}
        <div className="flex justify-center mb-8">
          <button
            onClick={() => onNavigate?.('join-agency')}
            className="relative flex flex-col items-center justify-center"
            style={{
              width: '332px',
              height: '183.5px',
              borderRadius: '32px',
              border: '2px solid rgba(0,0,0,0.1)',
              background: 'linear-gradient(249.73deg, #FFC0C0 16.13%, #ED7FF0 92.81%)',
              opacity: 1
            }}
          >
            {/* Crown Icon */}
            <div className="absolute -top-3 z-10">
              <svg className="w-8 h-8 text-yellow-500" fill="currentColor" viewBox="0 0 24 24">
                <path d="M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5zm2.7-2h8.6l.9-5.4L12 8.5 6.8 8.6l.9 5.4z"/>
              </svg>
            </div>
            
            {/* Button Text */}
            <div className="flex-1 flex items-center justify-center pt-4">
              <span className="text-black font-semibold text-lg">Join Agency</span>
            </div>
          </button>
        </div>

        {/* Third Button - Become a coin seller */}
        <div className="flex justify-center mb-8">
          <button
            onClick={() => onNavigate?.('coin-seller')}
            className="relative flex flex-col items-center justify-center"
            style={{
              width: '332px',
              height: '183.5px',
              borderRadius: '32px',
              border: '2px solid rgba(0,0,0,0.1)',
              background: 'linear-gradient(299.45deg, #6778FE 10.42%, #36FFDD 82.82%)',
              opacity: 1
            }}
          >
            {/* Crown Icon */}
            <div className="absolute -top-3 z-10">
              <svg className="w-8 h-8 text-yellow-500" fill="currentColor" viewBox="0 0 24 24">
                <path d="M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5zm2.7-2h8.6l.9-5.4L12 8.5 6.8 8.6l.9 5.4z"/>
              </svg>
            </div>
            
            {/* Button Text */}
            <div className="flex-1 flex items-center justify-center pt-4">
              <span className="text-black font-semibold text-lg">Become a coin seller</span>
            </div>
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

export default AgencyScreen