import React, { useState } from 'react'
import { motion } from 'framer-motion'

interface SignInScreenProps {
  onNext: () => void
  onBack: () => void
}

const SignInScreen: React.FC<SignInScreenProps> = ({ onNext, onBack }) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div 
      className="w-full min-h-screen flex flex-col relative overflow-hidden"
      style={{
        maxWidth: '430px',
        
        background: 'linear-gradient(91.52deg, #9055FA 1.16%, #ED7FF0 42.19%, #FFA475 83.22%)',
        margin: '0 auto'
      }}
    >

      {/* Back Arrow */}
      <button
        onClick={onBack}
        className="absolute top-16 left-6 z-10 w-8 h-8 flex items-center justify-center"
      >
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {/* Background Illustrations */}
      <div className="absolute inset-0 opacity-10">
        {/* Laptop Illustration */}
        <div className="absolute top-32 right-8 w-24 h-16 bg-white/20 rounded-lg"></div>
        {/* Smartphone Illustration */}
        <div className="absolute bottom-32 left-8 w-12 h-20 bg-white/20 rounded-lg"></div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col justify-center px-8 py-20 z-10">
        {/* Title */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">Sign in</h1>
        </div>

        {/* Form */}
        <div className="space-y-6">
          {/* Mobile/Email Input */}
          <div className="bg-white rounded-2xl p-4 shadow-xl">
            <input
              type="text"
              placeholder="Mobile/Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full text-gray-800 text-lg placeholder-gray-500 focus:outline-none"
            />
          </div>

          {/* Password Input */}
          <div className="bg-white rounded-2xl p-4 shadow-xl flex items-center">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Fill in password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="flex-1 text-gray-800 text-lg placeholder-gray-500 focus:outline-none"
            />
            <button
              onClick={() => setShowPassword(!showPassword)}
              className="ml-2 w-6 h-6 flex items-center justify-center"
            >
              <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {showPassword ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                )}
              </svg>
            </button>
          </div>

          {/* Remember Me & Forgot Password */}
          <div className="flex items-center justify-between">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded text-yellow-500 focus:ring-yellow-500"
              />
              <span className="text-white text-sm">Remember me</span>
            </label>
            <button className="text-gray-300 text-sm hover:text-white transition-colors">
              Forgot Password?
            </button>
          </div>

          {/* Sign up Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onNext}
            className="w-full bg-white rounded-2xl py-4 shadow-xl hover:shadow-2xl transition-all duration-300"
          >
            <span className="text-purple-600 font-semibold text-lg">Sign up</span>
          </motion.button>

          {/* Terms and Privacy Policy */}
          <div className="text-center">
            <p className="text-white text-xs">
              By using WorldLive, you agree to the{' '}
              <span className="underline cursor-pointer hover:text-gray-300 transition-colors">
                WorldLive Live Terms Of Services And Privacy Policy
              </span>
            </p>
          </div>
        </div>

        {/* More Login Methods */}
        <div className="mt-12">
          <div className="flex items-center space-x-4 mb-6">
            <div className="flex-1 h-px bg-white/30"></div>
            <span className="text-white/80 text-sm">More Login Methods</span>
            <div className="flex-1 h-px bg-white/30"></div>
          </div>

          <div className="flex justify-center space-x-8">
            {/* Google Login */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-green-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">G</span>
              </div>
            </motion.button>

            {/* Facebook Login */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <span className="text-white font-bold text-lg">f</span>
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SignInScreen
