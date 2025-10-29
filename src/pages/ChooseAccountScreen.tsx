import React from 'react'
import { motion } from 'framer-motion'

interface ChooseAccountScreenProps {
  onNext: () => void
  onBack: () => void
}

const ChooseAccountScreen: React.FC<ChooseAccountScreenProps> = ({ onNext, onBack: _onBack }) => {
  return (
    <div 
      className="w-full min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden"
      style={{
        maxWidth: '430px',
        
        background: 'linear-gradient(91.52deg, #9055FA 1.16%, #ED7FF0 42.19%, #FFA475 83.22%)',
        margin: '0 auto'
      }}
    >

      {/* Main White Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-sm bg-white rounded-3xl p-8 shadow-2xl"
      >
        {/* Title */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-black mb-2">Choose an account</h1>
          <p className="text-black text-lg">
            to continue to{' '}
            <span className="underline cursor-pointer hover:text-purple-600 transition-colors">
              WorldLive
            </span>
          </p>
        </div>

        {/* Account Options */}
        <div className="space-y-4 mb-6">
          {/* Existing Account */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onNext}
            className="w-full flex items-center space-x-4 p-4 rounded-2xl hover:bg-gray-50 transition-colors duration-200"
          >
            <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
              <span className="text-purple-600 font-bold text-lg">r</span>
            </div>
            <div className="flex-1 text-left">
              <h3 className="text-black font-semibold text-lg">John Deo</h3>
              <p className="text-gray-600 text-sm">johndeo0252@gmail.com</p>
            </div>
          </motion.button>

          {/* Add Another Account */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full flex items-center space-x-4 p-4 rounded-2xl hover:bg-gray-50 transition-colors duration-200"
          >
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <div className="flex-1 text-left">
              <h3 className="text-black font-semibold text-lg">Add another account</h3>
            </div>
          </motion.button>
        </div>

        {/* Separator Line */}
        <div className="w-full h-px bg-gray-300 mb-6"></div>

        {/* Disclaimer Text */}
        <div className="text-center">
          <p className="text-gray-700 text-sm leading-relaxed">
            To continue, Google will share your name, email address, and profile picture with{' '}
            <span className="underline cursor-pointer hover:text-purple-600 transition-colors">
              WorldLive
            </span>
            . Before using this app, review its{' '}
            <span className="underline cursor-pointer hover:text-purple-600 transition-colors">
              privacy policy
            </span>
            {' '}and{' '}
            <span className="underline cursor-pointer hover:text-purple-600 transition-colors">
              terms of service
            </span>
            .
          </p>
        </div>
      </motion.div>
    </div>
  )
}

export default ChooseAccountScreen
