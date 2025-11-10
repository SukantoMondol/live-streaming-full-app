import React, { useState } from 'react'
import { motion } from 'framer-motion'

interface SignUpScreenProps {
  onNext: () => void
}

const SignUpScreen: React.FC<SignUpScreenProps> = ({ onNext }) => {
  const [phoneNumber, setPhoneNumber] = useState('')
  const [countryCode, setCountryCode] = useState('+1')

  const handleKeyPress = (key: string) => {
    if (key === 'delete') {
      setPhoneNumber(prev => prev.slice(0, -1))
    } else if (key === '0' || (key >= '1' && key <= '9')) {
      setPhoneNumber(prev => prev + key)
    }
  }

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
      <div className="flex items-center py-4">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="w-8 h-8 flex items-center justify-center"
        >
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </motion.button>
      </div>

      {/* Main Content - Layout: Hello -> Phone Input -> Next Button (Upper Side) */}
      <div className="flex-1 flex flex-col relative z-10 pb-80">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6 pt-8 px-6"
        >
          {/* Title - Hello at Top */}
          <div className="text-center">
            <h1 className="text-6xl font-bold text-white mb-6" style={{ fontFamily: 'cursive' }}>Hello</h1>
          </div>

          {/* Phone Input */}
          <div className="bg-white rounded-2xl p-4 flex items-center gap-3 shadow-xl">
            {/* Country Code Selector - Small Box with Arrow */}
            <div className="bg-white border border-gray-200 rounded-lg px-3 py-2 flex items-center gap-1 min-w-[60px]">
              <span className="text-gray-800 font-semibold text-base">{countryCode}</span>
              <button
                onClick={() => {
                  const codes = ['+1', '+91', '+44', '+86', '+81']
                  const currentIndex = codes.indexOf(countryCode)
                  setCountryCode(codes[(currentIndex + 1) % codes.length])
                }}
                className="flex items-center"
              >
                <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>
            <input
              type="tel"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, '').slice(0, 15))}
              placeholder="Please enter your phone nu..."
              className="flex-1 bg-transparent text-gray-800 placeholder-gray-500 focus:outline-none text-lg"
            />
          </div>

          {/* Next Button - Upper Side */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onNext}
            className="w-full bg-white rounded-2xl py-4 text-purple-600 font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300"
          >
            Next
          </motion.button>

          {/* Terms */}
          <p className="text-purple-200 text-xs text-center px-4 leading-relaxed pt-2">
            By using Worldlive, you agree to the{' '}
            <span className="underline cursor-pointer hover:text-white transition-colors font-medium">
              Terms Of Services
            </span>
            {' '}And{' '}
            <span className="underline cursor-pointer hover:text-white transition-colors font-medium">
              Privacy Policy
            </span>
          </p>
        </motion.div>
      </div>

      {/* Background Illustration - Vintage Telephone */}
      <div 
        className="absolute opacity-30 z-0"
        style={{
          top: '240px',
          left: '93px',
          width: '337px',
          height: '353px'
        }}
      >
        <svg viewBox="0 0 337 353" className="w-full h-full">
          {/* Vintage Rotary Phone */}
          <g fill="none" stroke="#ED7FF0" strokeWidth="3">
            {/* Phone Base */}
            <rect x="50" y="200" width="120" height="80" rx="10" fill="#ED7FF0" opacity="0.3" />
            
            {/* Phone Handset */}
            <rect x="180" y="180" width="60" height="20" rx="10" fill="#FFA475" opacity="0.4" />
            <rect x="190" y="200" width="40" height="15" rx="5" fill="#FFA475" opacity="0.4" />
            
            {/* Rotary Dial */}
            <circle cx="110" y="240" r="25" fill="#9055FA" opacity="0.3" />
            <circle cx="110" y="240" r="20" fill="none" stroke="#9055FA" strokeWidth="2" />
            
            {/* Dial Numbers */}
            <text x="110" y="220" textAnchor="middle" fill="#9055FA" fontSize="12" fontWeight="bold">1</text>
            <text x="130" y="225" textAnchor="middle" fill="#9055FA" fontSize="12" fontWeight="bold">2</text>
            <text x="135" y="245" textAnchor="middle" fill="#9055FA" fontSize="12" fontWeight="bold">3</text>
            <text x="130" y="265" textAnchor="middle" fill="#9055FA" fontSize="12" fontWeight="bold">4</text>
            <text x="110" y="270" textAnchor="middle" fill="#9055FA" fontSize="12" fontWeight="bold">5</text>
            <text x="90" y="265" textAnchor="middle" fill="#9055FA" fontSize="12" fontWeight="bold">6</text>
            <text x="85" y="245" textAnchor="middle" fill="#9055FA" fontSize="12" fontWeight="bold">7</text>
            <text x="90" y="225" textAnchor="middle" fill="#9055FA" fontSize="12" fontWeight="bold">8</text>
            <text x="110" y="220" textAnchor="middle" fill="#9055FA" fontSize="12" fontWeight="bold">9</text>
            <text x="130" y="225" textAnchor="middle" fill="#9055FA" fontSize="12" fontWeight="bold">0</text>
            
            {/* Coiled Cord */}
            <path d="M 120 200 Q 150 180 180 190" stroke="#ED7FF0" strokeWidth="3" fill="none" />
            <path d="M 150 180 Q 170 160 190 170" stroke="#ED7FF0" strokeWidth="3" fill="none" />
            
            {/* Hand holding phone */}
            <ellipse cx="200" y="190" rx="15" ry="25" fill="#FFA475" opacity="0.4" />
            <ellipse cx="205" y="185" rx="8" ry="12" fill="#FFA475" opacity="0.6" />
          </g>
        </svg>
      </div>

      {/* Numeric Keypad - Small Size */}
      <div className="absolute bottom-0 left-0 right-0 bg-gray-200 p-3 pb-6 rounded-t-3xl">
        <div className="grid grid-cols-3 gap-2 max-w-xs mx-auto">
          {/* Row 1 */}
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleKeyPress('1')} 
            className="bg-white rounded-lg py-3 text-lg font-semibold shadow-sm hover:shadow-md transition-all duration-200 active:bg-gray-50"
          >
            <div className="text-gray-800">1</div>
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleKeyPress('2')} 
            className="bg-white rounded-lg py-3 text-lg font-semibold shadow-sm hover:shadow-md transition-all duration-200 active:bg-gray-50"
          >
            <div className="text-gray-800">2</div>
            <div className="text-[9px] text-gray-500 font-normal">ABC</div>
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleKeyPress('3')} 
            className="bg-white rounded-lg py-3 text-lg font-semibold shadow-sm hover:shadow-md transition-all duration-200 active:bg-gray-50"
          >
            <div className="text-gray-800">3</div>
            <div className="text-[9px] text-gray-500 font-normal">DEF</div>
          </motion.button>

          {/* Row 2 */}
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleKeyPress('4')} 
            className="bg-white rounded-lg py-3 text-lg font-semibold shadow-sm hover:shadow-md transition-all duration-200 active:bg-gray-50"
          >
            <div className="text-gray-800">4</div>
            <div className="text-[9px] text-gray-500 font-normal">GHI</div>
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleKeyPress('5')} 
            className="bg-white rounded-lg py-3 text-lg font-semibold shadow-sm hover:shadow-md transition-all duration-200 active:bg-gray-50"
          >
            <div className="text-gray-800">5</div>
            <div className="text-[9px] text-gray-500 font-normal">JKL</div>
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleKeyPress('6')} 
            className="bg-white rounded-lg py-3 text-lg font-semibold shadow-sm hover:shadow-md transition-all duration-200 active:bg-gray-50"
          >
            <div className="text-gray-800">6</div>
            <div className="text-[9px] text-gray-500 font-normal">MNO</div>
          </motion.button>

          {/* Row 3 */}
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleKeyPress('7')} 
            className="bg-white rounded-lg py-3 text-lg font-semibold shadow-sm hover:shadow-md transition-all duration-200 active:bg-gray-50"
          >
            <div className="text-gray-800">7</div>
            <div className="text-[9px] text-gray-500 font-normal">PQRS</div>
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleKeyPress('8')} 
            className="bg-white rounded-lg py-3 text-lg font-semibold shadow-sm hover:shadow-md transition-all duration-200 active:bg-gray-50"
          >
            <div className="text-gray-800">8</div>
            <div className="text-[9px] text-gray-500 font-normal">TUV</div>
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleKeyPress('9')} 
            className="bg-white rounded-lg py-3 text-lg font-semibold shadow-sm hover:shadow-md transition-all duration-200 active:bg-gray-50"
          >
            <div className="text-gray-800">9</div>
            <div className="text-[9px] text-gray-500 font-normal">WXYZ</div>
          </motion.button>

          {/* Row 4 */}
          <div></div>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleKeyPress('0')} 
            className="bg-white rounded-lg py-3 text-lg font-semibold shadow-sm hover:shadow-md transition-all duration-200 active:bg-gray-50"
          >
            <div className="text-gray-800">0</div>
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleKeyPress('delete')} 
            className="bg-gray-700 rounded-lg py-2 text-xs font-medium text-white shadow-sm hover:shadow-md transition-all duration-200 active:bg-gray-800 flex items-center justify-center"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2M3 12l6.414 6.414a2 2 0 001.414.586H19a2 2 0 002-2V7a2 2 0 00-2-2h-8.172a2 2 0 00-1.414.586L3 12z" />
            </svg>
          </motion.button>
        </div>
      </div>
    </div>
  )
}

export default SignUpScreen
