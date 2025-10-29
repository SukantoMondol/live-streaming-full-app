import React, { useState } from 'react'
import { motion } from 'framer-motion'

interface VerifyScreenProps {
  onNext: () => void
}

const VerifyScreen: React.FC<VerifyScreenProps> = ({ onNext }) => {
  const [code, setCode] = useState(['4', '7', '', ''])

  const handleCodeChange = (index: number, value: string) => {
    if (value.length > 1) return
    const newCode = [...code]
    newCode[index] = value
    setCode(newCode)

    // Auto-focus next input
    if (value && index < 3) {
      const nextInput = document.getElementById(`code-${index + 1}`)
      nextInput?.focus()
    }
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      const prevInput = document.getElementById(`code-${index - 1}`)
      prevInput?.focus()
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

      {/* Main Content - Centered in Middle */}
      <div className="flex-1 flex flex-col justify-center items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-8 w-full max-w-md px-6"
        >
          {/* Title */}
          <div className="text-center">
            <h1 className="text-5xl font-bold text-white mb-4">Verify</h1>
            <p className="text-white text-lg opacity-90">
              Please enter the 4-digit code sent to your number
            </p>
          </div>

          {/* Code Input */}
          <div className="flex justify-center space-x-4">
            {code.map((digit, index) => (
              <motion.input
                key={index}
                id={`code-${index}`}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleCodeChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                className="w-16 h-16 bg-white rounded-full text-center text-2xl font-bold text-gray-800 focus:outline-none focus:ring-4 focus:ring-purple-300 shadow-xl border-2 border-white"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              />
            ))}
          </div>

          {/* Submit Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onNext}
            className="w-full bg-white rounded-2xl py-4 text-purple-600 font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300"
          >
            Submit
          </motion.button>

          {/* Resend OTP - Centered */}
          <div className="text-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              className="text-white opacity-90 hover:opacity-100 transition-all duration-300 underline"
            >
              Resend OTP
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default VerifyScreen
