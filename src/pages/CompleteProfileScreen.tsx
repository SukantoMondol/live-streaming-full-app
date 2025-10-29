import React, { useState } from 'react'
import { motion } from 'framer-motion'

interface CompleteProfileScreenProps {
  onNext: () => void
}

const CompleteProfileScreen: React.FC<CompleteProfileScreenProps> = ({ onNext }) => {
  const [username, setUsername] = useState('')
  const [age, setAge] = useState('')
  const [gender, setGender] = useState('')
  const [invitationNumber, setInvitationNumber] = useState('')
  
  // Generate user ID based on role
  const generateUserId = () => {
    // This would typically come from backend/database based on user role
    // For now, using example BD business developer ID
    return 1001
  }
  
  const userId = generateUserId()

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
        <h2 className="text-white font-semibold text-lg">Complete your profile</h2>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          {/* Profile Picture */}
          <div className="flex flex-col items-center">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="relative w-32 h-32 rounded-full overflow-hidden shadow-2xl"
            >
              <img 
                src="/image.png" 
                alt="Profile Picture" 
                className="w-full h-full object-cover"
                onError={(e) => {
                  console.log('Profile image failed to load:', e);
                  e.currentTarget.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTI4IiBoZWlnaHQ9IjEyOCIgdmlld0JveD0iMCAwIDEyOCAxMjgiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMjgiIGhlaWdodD0iMTI4IiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik02NCA0MEM3My45NDExIDQwIDgyIDQ4LjA1ODkgODIgNThDODIgNjcuOTQxMSA3My45NDExIDc2IDY0IDc2QzU0LjA1ODkgNzYgNDYgNjcuOTQxMSA0NiA1OEM0NiA0OC4wNTg5IDU0LjA1ODkgNDAgNjQgNDBaIiBmaWxsPSIjOUI5QkE1Ii8+CjxwYXRoIGQ9Ik0zNiAxMDBDNDUuOTQxMSAxMDAgNTQgMTA4LjA1OSA1NCAxMThDNTQgMTI3Ljk0MSA0NS45NDExIDEzNiAzNiAxMzZDMjYuMDU4OSAxMzYgMTggMTI3Ljk0MSAxOCAxMThDMTggMTA4LjA1OSAyNi4wNTg5IDEwMCAzNiAxMDBaIiBmaWxsPSIjOUI5QkE1Ii8+CjxwYXRoIGQ9Ik05MiAxMDBDMTAxLjk0MSAxMDAgMTEwIDEwOC4wNTkgMTEwIDExOEMxMTAgMTI3Ljk0MSAxMDEuOTQxIDEzNiA5MiAxMzZDODIuMDU4OSAxMzYgNzQgMTI3Ljk0MSA3NCAxMThDNzQgMTA4LjA1OSA4Mi4wNTg5IDEwMCA5MiAxMDBaIiBmaWxsPSIjOUI5QkE1Ii8+Cjwvc3ZnPgo=';
                }}
              />
              <div className="absolute bottom-0 right-0 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg">
                <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
            </motion.div>
            {/* User ID Display */}
            <div className="mt-4 text-white text-center">
              <span className="text-sm font-semibold">ID: {userId}</span>
            </div>
          </div>

          {/* Form Fields */}
          <div className="space-y-4">
            {/* Username */}
            <div className="bg-white rounded-2xl p-4 shadow-xl">
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="User name xyz"
                className="w-full bg-transparent text-gray-800 placeholder-gray-500 focus:outline-none text-lg"
              />
            </div>

            {/* Age */}
            <div className="bg-white rounded-2xl p-4 shadow-xl">
              <select
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="w-full bg-transparent text-gray-800 focus:outline-none text-lg"
              >
                <option value="">Select age</option>
                <option value="18">18</option>
                <option value="19">19</option>
                <option value="20">20</option>
                <option value="21">21</option>
                <option value="22">22</option>
                <option value="23">23</option>
                <option value="24">24</option>
                <option value="25">25</option>
              </select>
            </div>
          </div>

          {/* Gender Selection */}
          <div className="space-y-4">
            <p className="text-white text-lg font-semibold text-center">What is your gender?</p>
            <div className="flex justify-center items-center space-x-8">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setGender('male')}
                className={`w-20 h-20 rounded-full flex flex-col items-center justify-center ${
                  gender === 'male' ? 'bg-blue-500' : 'bg-white/20'
                }`}
              >
                <img 
                  src="/image1.png" 
                  alt="Male Avatar" 
                  className="w-12 h-12 rounded-full object-cover"
                  onError={(e) => {
                    console.log('Male avatar failed to load:', e);
                    e.currentTarget.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDgiIGhlaWdodD0iNDgiIHZpZXdCb3g9IjAgMCA0OCA0OCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjQ4IiBoZWlnaHQ9IjQ4IiBmaWxsPSIjMDA3QkZGIi8+CjxwYXRoIGQ9Ik0yNCAyMEMyNy4zMTM3IDIwIDMwIDE3LjMxMzcgMzAgMTVDMzAgMTIuNjg2MyAyNy4zMTM3IDEwIDI0IDEwQzIwLjY4NjMgMTAgMTggMTIuNjg2MyAxOCAxNUMyOCAxNy4zMTM3IDIwLjY4NjMgMjAgMjQgMjBaIiBmaWxsPSJ3aGl0ZSIvPgo8cGF0aCBkPSJNMTIgMzZDMjEuOTQxMSAzNiAzMCAyOC4wNTg5IDMwIDE4QzMwIDcuOTQxMTMgMjEuOTQxMSAwIDEyIDBDMi4wNTg4NyAwIC02IDcuOTQxMTMgLTYgMThDLTYgMjguMDU4OSAyLjA1ODg3IDM2IDEyIDM2WiIgZmlsbD0id2hpdGUiLz4KPC9zdmc+Cg==';
                  }}
                />
                <span className="text-white text-sm font-semibold mt-1">Male</span>
              </motion.button>
              
              <span className="text-white/60 text-lg">Or</span>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setGender('female')}
                className={`w-20 h-20 rounded-full flex flex-col items-center justify-center ${
                  gender === 'female' ? 'bg-pink-500' : 'bg-white/20'
                }`}
              >
                <img 
                  src="/image2.png" 
                  alt="Female Avatar" 
                  className="w-12 h-12 rounded-full object-cover"
                  onError={(e) => {
                    console.log('Female avatar failed to load:', e);
                    e.currentTarget.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDgiIGhlaWdodD0iNDgiIHZpZXdCb3g9IjAgMCA0OCA0OCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjQ4IiBoZWlnaHQ9IjQ4IiBmaWxsPSIjRkY2MkE1Ii8+CjxwYXRoIGQ9Ik0yNCAyMEMyNy4zMTM3IDIwIDMwIDE3LjMxMzcgMzAgMTVDMzAgMTIuNjg2MyAyNy4zMTM3IDEwIDI0IDEwQzIwLjY4NjMgMTAgMTggMTIuNjg2MyAxOCAxNUMyOCAxNy4zMTM3IDIwLjY4NjMgMjAgMjQgMjBaIiBmaWxsPSJ3aGl0ZSIvPgo8cGF0aCBkPSJNMTIgMzZDMjEuOTQxMSAzNiAzMCAyOC4wNTg5IDMwIDE4QzMwIDcuOTQxMTMgMjEuOTQxMSAwIDEyIDBDMi4wNTg4NyAwIC02IDcuOTQxMTMgLTYgMThDLTYgMjguMDU4OSAyLjA1ODg3IDM2IDEyIDM2WiIgZmlsbD0id2hpdGUiLz4KPC9zdmc+Cg==';
                  }}
                />
                <span className="text-white text-sm font-semibold mt-1">Female</span>
              </motion.button>
            </div>
          </div>

          {/* Description */}
          <p className="text-white/80 text-sm text-left px-2">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.Lorem.
          </p>

          {/* Invitation Number */}
          <div className="bg-white rounded-2xl p-4 shadow-xl">
            <input
              type="text"
              value={invitationNumber}
              onChange={(e) => setInvitationNumber(e.target.value)}
              placeholder="Invitation Number"
              className="w-full bg-transparent text-gray-800 placeholder-gray-500 focus:outline-none text-lg"
            />
          </div>

          {/* Start Journey Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onNext}
            className="w-full bg-white rounded-2xl py-4 text-purple-600 font-semibold text-xl shadow-xl hover:shadow-2xl transition-all duration-300"
          >
            Start Journey
          </motion.button>
        </motion.div>
      </div>
    </div>
  )
}

export default CompleteProfileScreen
