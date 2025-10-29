import React from 'react'
import { motion } from 'framer-motion'

interface PhotoUploadPageProps {
  onNavigate?: (screen: string) => void
  onBack?: () => void
}

const PhotoUploadPage: React.FC<PhotoUploadPageProps> = ({ onNavigate, onBack }) => {
  const uploadOptions = [
    {
      id: 'upload-picture',
      label: 'Upload Picture',
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="2"/>
          <path d="M8 12L10.5 14.5L16 9" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M12 8V12" stroke="white" strokeWidth="2" strokeLinecap="round"/>
          <path d="M8 12H12" stroke="white" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      )
    },
    {
      id: 'selfie-id',
      label: 'Selfi With your ID',
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="2"/>
          <path d="M8 12L10.5 14.5L16 9" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <rect x="6" y="6" width="12" height="8" rx="1" stroke="white" strokeWidth="2"/>
          <path d="M9 9H15" stroke="white" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      )
    },
    {
      id: 'upload-video',
      label: 'Upload your Short video',
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="2"/>
          <path d="M8 12L10.5 14.5L16 9" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <polygon points="10,8 16,12 10,16" fill="white"/>
        </svg>
      )
    }
  ]

  return (
    <div 
      className="min-h-screen flex flex-col"
      style={{
        background: 'linear-gradient(180deg, #E8F5E8 0%, #F0E8FF 100%)'
      }}
    >
      {/* Header */}
      <div className="flex items-center px-6 py-4">
        <button 
          onClick={() => onBack?.()}
          className="mr-4"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M15 18L9 12L15 6" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <h1 className="text-black text-lg font-bold">Authentication</h1>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center px-6">
        {/* Large Profile Icon */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="w-32 h-32 rounded-full flex items-center justify-center mb-6"
          style={{
            background: 'linear-gradient(135deg, #FFD700 0%, #90EE90 100%)'
          }}
        >
          <svg width="80" height="80" viewBox="0 0 24 24" fill="none">
            <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM21 9V7L15 7.5V9H21ZM3 9V7L9 7.5V9H3ZM12 7.5C9.5 7.5 7.5 9.5 7.5 12C7.5 14.5 9.5 16.5 12 16.5C14.5 16.5 16.5 14.5 16.5 12C16.5 9.5 14.5 7.5 12 7.5ZM12 9C13.4 9 14.5 10.1 14.5 11.5C14.5 12.9 13.4 14 12 14C10.6 14 9.5 12.9 9.5 11.5C9.5 10.1 10.6 9 12 9ZM6.5 10.5C5.7 10.5 5 11.2 5 12C5 12.8 5.7 13.5 6.5 13.5C7.3 13.5 8 12.8 8 12C8 11.2 7.3 10.5 6.5 10.5ZM17.5 10.5C16.7 10.5 16 11.2 16 12C16 12.8 16.7 13.5 17.5 13.5C18.3 13.5 19 12.8 19 12C19 11.2 18.3 10.5 17.5 10.5Z" fill="#2D5016"/>
          </svg>
        </motion.div>

        {/* Instruction Text */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-black text-base text-center mb-8"
        >
          Please upload a clear photo of yourself first
        </motion.p>

        {/* Upload Options */}
        <div className="flex justify-center gap-8 mb-12">
          {uploadOptions.map((option, index) => (
            <motion.div
              key={option.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="flex flex-col items-center"
            >
              <div 
                className="w-16 h-16 rounded-full flex items-center justify-center mb-2"
                style={{
                  background: 'linear-gradient(135deg, #87CEEB 0%, #DDA0DD 100%)'
                }}
              >
                {option.icon}
              </div>
              <span className="text-black text-sm text-center">{option.label}</span>
            </motion.div>
          ))}
        </div>

        {/* Bottom Buttons */}
        <div className="w-full max-w-sm space-y-4">
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="w-full py-4 rounded-xl border-2 border-purple-500 bg-white text-purple-500 text-base font-medium"
          >
            Upload a photo of yourself
          </motion.button>
          
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            onClick={() => onNavigate?.('phone-binding')}
            className="w-full py-4 rounded-xl text-white text-base font-medium"
            style={{
              background: 'linear-gradient(90deg, #8B5CF6 0%, #EC4899 100%)'
            }}
          >
            Start to certificate
          </motion.button>
        </div>
      </div>
    </div>
  )
}

export default PhotoUploadPage
