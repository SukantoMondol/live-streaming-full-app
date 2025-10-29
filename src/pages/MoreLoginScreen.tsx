import React from 'react'

interface MoreLoginScreenProps {
  onNext: () => void
  onBack: () => void
}

const MoreLoginScreen: React.FC<MoreLoginScreenProps> = ({ onNext, onBack: _onBack }) => {
  return (
    <div 
      className="w-full min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden"
      style={{
        maxWidth: '430px',
        
        background: 'linear-gradient(91.52deg, #9055FA 1.16%, #ED7FF0 42.19%, #FFA475 83.22%)',
        margin: '0 auto'
      }}
    >
      {/* Main Content */}
      <div className="flex flex-col items-center space-y-8 z-10">
        {/* Logo */}
        <div className="flex flex-col items-center">
          <img 
            src="/world live.png" 
            alt="World Live Logo" 
            className="w-48 h-26 object-contain mb-8"
            style={{ width: '195px', height: '105px' }}
          />
        </div>

        {/* Connect With Phone Button */}
        <button
          onClick={onNext}
          className="w-full max-w-sm bg-white rounded-2xl px-6 py-4 flex items-center justify-center space-x-3 shadow-xl hover:shadow-2xl transition-all duration-300"
        >
          <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
          </div>
          <span className="text-gray-800 font-semibold text-lg">
            Connect With Phone
          </span>
        </button>

        {/* More Login Methods */}
        <div className="w-full max-w-sm">
          <div className="flex items-center space-x-4 mb-6">
            <div className="flex-1 h-px bg-white/30"></div>
            <span className="text-white/80 text-sm">More Login Methods</span>
            <div className="flex-1 h-px bg-white/30"></div>
          </div>

          <div className="flex justify-center">
            <button className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm hover:bg-white/30 transition-all duration-300">
              <svg className="w-6 h-6 text-white" viewBox="0 0 24 24">
                <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Terms and Privacy Policy */}
      <div className="absolute bottom-8 left-6 right-6 z-10">
        <div className="flex items-center justify-center space-x-2">
          <input type="checkbox" className="w-4 h-4 rounded text-purple-600 focus:ring-purple-500" />
          <span className="text-white/80 text-xs text-center">
            By using WorldLive, you agree to the{' '}
            <span className="underline cursor-pointer hover:text-white transition-colors">
              WorldLive Live Terms Of Services
            </span>
            {' '}And{' '}
            <span className="underline cursor-pointer hover:text-white transition-colors">
              Privacy Policy
            </span>
          </span>
        </div>
      </div>
    </div>
  )
}

export default MoreLoginScreen
