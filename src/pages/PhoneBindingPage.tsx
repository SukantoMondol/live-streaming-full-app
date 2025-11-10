import React from 'react'
import { motion } from 'framer-motion'

interface PhoneBindingPageProps {
  onNavigate?: (screen: string) => void
  onBack?: () => void
}

const PhoneBindingPage: React.FC<PhoneBindingPageProps> = ({ onNavigate: _onNavigate, onBack: _onBack }) => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Section with Illustration */}
      <div 
        className="relative flex-1 flex flex-col"
        style={{
          background: 'linear-gradient(135deg, #1a0b2e 0%, #16213e 50%, #0f3460 100%)'
        }}
      >
        {/* Illustration Section */}
        <div className="flex-1 flex items-center justify-center relative overflow-hidden">
          {/* Background Effects */}
          <div className="absolute inset-0">
            {/* Bokeh circles */}
            <div className="absolute top-10 left-10 w-3 h-3 bg-white rounded-full opacity-60"></div>
            <div className="absolute top-20 right-16 w-2 h-2 bg-blue-300 rounded-full opacity-40"></div>
            <div className="absolute top-32 left-20 w-4 h-4 bg-red-300 rounded-full opacity-50"></div>
            <div className="absolute bottom-20 right-10 w-3 h-3 bg-white rounded-full opacity-30"></div>
            <div className="absolute bottom-32 left-16 w-2 h-2 bg-blue-400 rounded-full opacity-60"></div>
            <div className="absolute top-40 right-8 w-3 h-3 bg-red-400 rounded-full opacity-40"></div>
            <div className="absolute bottom-40 left-8 w-2 h-2 bg-white rounded-full opacity-50"></div>
            <div className="absolute top-16 left-32 w-3 h-3 bg-blue-300 rounded-full opacity-30"></div>
            <div className="absolute bottom-16 right-32 w-4 h-4 bg-red-300 rounded-full opacity-40"></div>
            
            {/* Laser lines */}
            <div className="absolute top-0 left-0 w-full h-full">
              <div className="absolute top-20 left-0 w-full h-0.5 bg-pink-400 opacity-60 transform rotate-12"></div>
              <div className="absolute top-40 right-0 w-full h-0.5 bg-green-400 opacity-50 transform -rotate-12"></div>
              <div className="absolute bottom-20 left-0 w-full h-0.5 bg-blue-400 opacity-40 transform rotate-6"></div>
              <div className="absolute bottom-40 right-0 w-full h-0.5 bg-yellow-400 opacity-50 transform -rotate-6"></div>
            </div>
          </div>

          {/* Main Illustration */}
          <div className="relative z-10 flex items-center justify-center">
            <img 
              src="/veri.png" 
              alt="Karaoke illustration" 
              className="w-80 h-80 object-contain"
            />
          </div>

          {/* Glowing effect behind characters */}
          <div className="absolute top-1/2 right-1/4 w-32 h-32 bg-yellow-300 rounded-full opacity-20 blur-xl"></div>
        </div>

        {/* Wave Separator */}
        <div className="relative">
          <svg 
            className="w-full h-16" 
            viewBox="0 0 1200 120" 
            preserveAspectRatio="none"
          >
            <path 
              d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" 
              fill="white" 
              opacity="1"
            ></path>
          </svg>
        </div>
      </div>

      {/* Bottom Section with Form */}
      <div 
        className="px-6 py-8"
        style={{
          background: 'linear-gradient(180deg, #F0E8FF 0%, #E8F5E8 100%)'
        }}
      >
        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-black text-2xl font-bold text-center mb-8"
        >
          Bind a Phone
        </motion.h1>

        {/* Phone Input Field */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-xl p-4 mb-6 shadow-sm"
        >
          <div className="flex items-center">
            {/* Country Code */}
            <div className="flex items-center mr-4">
              <span className="text-gray-700 text-lg font-medium">+1</span>
              <svg className="w-4 h-4 text-gray-500 ml-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </div>
            
            {/* Separator */}
            <div className="w-px h-6 bg-gray-300 mr-4"></div>
            
            {/* Phone Input */}
            <input
              type="tel"
              placeholder="Please enter your phone nu..."
              className="flex-1 text-gray-700 placeholder-gray-400 text-lg outline-none"
            />
          </div>
        </motion.div>

        {/* Next Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="w-full py-4 rounded-xl text-white text-lg font-bold mb-6"
          style={{
            background: 'linear-gradient(90deg, #8B5CF6 0%, #87CEEB 100%)'
          }}
        >
          Next
        </motion.button>

        {/* Legal Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-center text-sm text-gray-600"
        >
          <span>By using Worldlive, you agree to the </span>
          <a href="#" className="text-blue-600 underline">Terms Of Services</a>
          <span> And </span>
          <a href="#" className="text-blue-600 underline">Privacy Policy</a>
        </motion.div>
      </div>
    </div>
  )
}

export default PhoneBindingPage
