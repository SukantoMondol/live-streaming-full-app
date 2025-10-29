import React from 'react'

interface SplashScreenProps {
  onNext: () => void
  onMoreLogin: () => void
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onNext, onMoreLogin }) => {
  return (
    <div 
      className="w-full min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden mobile-container"
      style={{
        maxWidth: '430px',
        background: 'linear-gradient(91.52deg, #9055FA 1.16%, #ED7FF0 42.19%, #FFA475 83.22%)'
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

        {/* Google Login Button */}
        <button
          onClick={onNext}
          className="w-full max-w-sm bg-white rounded-2xl px-6 py-4 flex items-center justify-center space-x-3 shadow-xl hover:shadow-2xl transition-all duration-300"
        >
          <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-green-500 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-sm">G</span>
          </div>
          <span className="text-gray-800 font-semibold text-lg">
            Continue with Google
          </span>
        </button>

        {/* More Login Methods */}
        <div className="w-full max-w-sm">
          <div className="flex items-center space-x-4 mb-6">
            <div className="flex-1 h-px bg-white/30"></div>
            <span className="text-white/80 text-sm">More Login Methods</span>
            <div className="flex-1 h-px bg-white/30"></div>
          </div>

          <div className="flex justify-center space-x-6">
            <button 
              onClick={onMoreLogin}
              className="w-11 h-11 flex items-center justify-center hover:scale-110 transition-all duration-300"
            >
              <img 
                src="/Group 1000001674.png" 
                alt="Phone Icon" 
                className="w-11 h-11 object-contain"
              />
            </button>
            <button className="w-11 h-11 flex items-center justify-center hover:scale-110 transition-all duration-300">
              <img 
                src="/Group 1000002316.png" 
                alt="Facebook Icon" 
                className="w-11 h-11 object-contain"
              />
            </button>
          </div>

          {/* Terms and Privacy Policy */}
          <div className="flex items-center justify-center space-x-2 mt-6">
            <input type="checkbox" className="w-4 h-4 rounded text-purple-600 focus:ring-purple-500" />
            <span className="text-white/80 text-xs text-center">
              By using WorldLive you agree to the{' '}
              <span className="underline cursor-pointer hover:text-white transition-colors">
                WorldLive Terms of Services
              </span>
              {' '}And{' '}
              <span className="underline cursor-pointer hover:text-white transition-colors">
                Privacy Policy
              </span>
            </span>
          </div>
        </div>
      </div>

    </div>
  )
}

export default SplashScreen
