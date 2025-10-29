import React, { useState } from 'react'
import { motion } from 'framer-motion'

interface CustomerServicePageProps {
  onNavigate?: (screen: string) => void
  onBack?: () => void
}

const CustomerServicePage: React.FC<CustomerServicePageProps> = ({ onNavigate: _onNavigate, onBack }) => {
  const [description, setDescription] = useState('')
  const [phone, setPhone] = useState('')
  const [gmail, setGmail] = useState('')

  const handleDescriptionChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value
    if (value.length <= 250) {
      setDescription(value)
    }
  }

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
        <h1 className="text-gray-800 text-lg font-bold">Contact customer service</h1>
      </div>

      {/* Form Content */}
      <div className="flex-1 px-6 pb-6">
        <div className="space-y-6">
          {/* Problem Type */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <label className="block text-gray-800 text-sm font-medium mb-2">
              Problem Type
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="Please select the problem type"
                className="w-full px-4 py-3 bg-white rounded-xl border border-gray-200 text-gray-800 placeholder-gray-400 focus:outline-none focus:border-purple-400"
              />
              <svg 
                className="absolute right-4 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" 
                fill="currentColor" 
                viewBox="0 0 20 20"
              >
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </div>
          </motion.div>

          {/* Issue Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <label className="block text-gray-800 text-sm font-medium mb-2">
              Please Describe your issue
            </label>
            <div className="relative">
              <textarea
                value={description}
                onChange={handleDescriptionChange}
                placeholder="Please Describe your issue....."
                rows={4}
                className="w-full px-4 py-3 bg-white rounded-xl border border-gray-200 text-gray-800 placeholder-gray-400 focus:outline-none focus:border-purple-400 resize-none"
              />
              <div className="absolute bottom-2 right-2 text-gray-400 text-xs">
                {description.length}/250
              </div>
            </div>
          </motion.div>

          {/* Upload Photo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <label className="block text-gray-800 text-sm font-medium mb-2">
              Upload photo
            </label>
            <div className="bg-gray-200 rounded-xl p-8 flex items-center justify-center mb-2">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                <path d="M23 19C23 20.1 22.1 21 21 21H3C1.9 21 1 20.1 1 19V8C1 6.9 1.9 6 3 6H7L9 4H15L17 6H21C22.1 6 23 6.9 23 8V19ZM12 17C14.76 17 17 14.76 17 12C17 9.24 14.76 7 12 7C9.24 7 7 9.24 7 12C7 14.76 9.24 17 12 17ZM12 9C13.66 9 15 10.34 15 12C15 13.66 13.66 15 12 15C10.34 15 9 13.66 9 12C9 10.34 10.34 9 12 9Z" fill="#6B7280"/>
              </svg>
            </div>
            <p className="text-gray-600 text-xs">
              Upload up to 5 photos, the size of each photo does not exceed 2MB
            </p>
          </motion.div>

          {/* Phone Input */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <label className="block text-gray-800 text-sm font-medium mb-2">
              Phone
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone"
              className="w-full px-4 py-3 bg-white rounded-xl border border-gray-200 text-gray-800 placeholder-gray-400 focus:outline-none focus:border-purple-400"
            />
          </motion.div>

          {/* Gmail Input */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <label className="block text-gray-800 text-sm font-medium mb-2">
              Gmail
            </label>
            <input
              type="email"
              value={gmail}
              onChange={(e) => setGmail(e.target.value)}
              placeholder="Gmail"
              className="w-full px-4 py-3 bg-white rounded-xl border border-gray-200 text-gray-800 placeholder-gray-400 focus:outline-none focus:border-purple-400"
            />
          </motion.div>
        </div>

        {/* Submit Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="w-full py-4 rounded-xl text-white text-lg font-bold mt-8"
          style={{
            background: 'linear-gradient(90deg, #87CEEB 0%, #8B5CF6 50%, #EC4899 100%)'
          }}
        >
          Submit
        </motion.button>
      </div>
    </div>
  )
}

export default CustomerServicePage
