import React, { useState } from 'react'
import { motion } from 'framer-motion'

interface SignUpWithPhoneScreenProps {
  onNext: () => void
}

const SignUpWithPhoneScreen: React.FC<SignUpWithPhoneScreenProps> = ({ onNext }) => {
  const [verificationCode, setVerificationCode] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div 
      className="w-full min-h-screen flex flex-col px-6 relative overflow-hidden"
      style={{
        maxWidth: '430px',
        
        background: 'linear-gradient(91.52deg, #9055FA 1.16%, #ED7FF0 42.19%, #FFA475 83.22%)',
        margin: '0 auto'
      }}
    >

      {/* Header */}
      <div className="flex items-center justify-center py-4 relative">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="absolute left-0 w-8 h-8 flex items-center justify-center"
        >
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </motion.button>
        <h2 className="text-white font-semibold text-lg">Sign up with phone number</h2>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col justify-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          {/* Verification Code Input */}
          <div className="bg-white rounded-2xl p-4 shadow-xl">
            <input
              type="text"
              value={verificationCode}
              onChange={(e) => setVerificationCode(e.target.value)}
              placeholder="Fill in Verification code"
              className="w-full bg-transparent text-gray-800 placeholder-gray-500 focus:outline-none text-lg"
            />
          </div>

          {/* Password Input */}
          <div className="space-y-2">
            <div className="bg-white rounded-2xl p-4 shadow-xl flex items-center space-x-3">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Fill in password"
                className="flex-1 bg-transparent text-gray-800 placeholder-gray-500 focus:outline-none text-lg"
              />
              <button
                onClick={() => setShowPassword(!showPassword)}
                className="w-6 h-6 flex items-center justify-center"
              >
                <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {showPassword ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                  )}
                </svg>
              </button>
            </div>
            <p className="text-white/80 text-sm px-2">
              Set 8-16 letter as a password
            </p>
          </div>

          {/* Next Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onNext}
            className="w-full bg-white rounded-2xl py-4 text-purple-600 font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300"
          >
            Next
          </motion.button>

          {/* Terms */}
          <div className="text-center">
            <p className="text-white/80 text-sm">
              By using Worldlive, you agree to the{' '}
              <span className="underline cursor-pointer hover:text-white transition-colors">
                Terms Of Services
              </span>
              {' '}And{' '}
              <span className="underline cursor-pointer hover:text-white transition-colors">
                Privacy Policy
              </span>
            </p>
          </div>
        </motion.div>
      </div>

      {/* Background Illustrations */}
      <div className="absolute inset-0 z-0">
        {/* Laptop Illustration */}
        <div 
          className="absolute opacity-20"
          style={{
            top: '200px',
            left: '50px',
            width: '200px',
            height: '150px'
          }}
        >
          <svg viewBox="0 0 200 150" className="w-full h-full">
            <g fill="none" stroke="#ED7FF0" strokeWidth="2">
              {/* Laptop Base */}
              <rect x="20" y="80" width="120" height="60" rx="5" fill="#ED7FF0" opacity="0.3" />
              {/* Laptop Screen */}
              <rect x="30" y="40" width="100" height="50" rx="3" fill="#FFA475" opacity="0.4" />
              {/* Screen Content */}
              <rect x="40" y="50" width="80" height="30" rx="2" fill="#9055FA" opacity="0.5" />
            </g>
          </svg>
        </div>

        {/* Smartphone Illustration */}
        <div 
          className="absolute opacity-20"
          style={{
            bottom: '50px',
            right: '30px',
            width: '120px',
            height: '200px'
          }}
        >
          <svg viewBox="0 0 120 200" className="w-full h-full">
            <g fill="none" stroke="#FFA475" strokeWidth="2">
              {/* Phone Body */}
              <rect x="20" y="20" width="80" height="160" rx="10" fill="#FFA475" opacity="0.3" />
              {/* Screen */}
              <rect x="30" y="40" width="60" height="100" rx="5" fill="#ED7FF0" opacity="0.4" />
              {/* Envelope Icon */}
              <rect x="45" y="60" width="30" height="20" rx="2" fill="#9055FA" opacity="0.6" />
              <path d="M45 60 L60 70 L75 60" stroke="#9055FA" strokeWidth="2" fill="none" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  )
}

export default SignUpWithPhoneScreen
