import React, { useState, useRef } from 'react'
import { motion } from 'framer-motion'

interface CompleteProfileScreenProps {
  onNext: () => void
}

const CompleteProfileScreen: React.FC<CompleteProfileScreenProps> = ({ onNext }) => {
  const [username, setUsername] = useState('')
  const [age, setAge] = useState('')
  const [gender, setGender] = useState('')
  const [invitationNumber, setInvitationNumber] = useState('')
  const [profilePicture, setProfilePicture] = useState<string>('/user.jpg')
  const fileInputRef = useRef<HTMLInputElement>(null)
  
  // Generate user ID based on role
  const generateUserId = () => {
    return 1001
  }
  
  const userId = generateUserId()

  // Handle profile picture upload
  const handleProfilePictureClick = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setProfilePicture(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  // Update profile picture when gender is selected
  const handleGenderSelect = (selectedGender: string) => {
    setGender(selectedGender)
    if (selectedGender === 'male') {
      setProfilePicture('/image1.png')
    } else if (selectedGender === 'female') {
      setProfilePicture('/image2.png')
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
              whileTap={{ scale: 0.95 }}
              onClick={handleProfilePictureClick}
              className="relative w-32 h-32 rounded-full overflow-hidden shadow-2xl cursor-pointer border-4 border-white"
            >
              <img 
                src={profilePicture} 
                alt="Profile Picture" 
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.src = '/user.jpg'
                }}
              />
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                <div className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 0 0110.07 4h3.86a2 0 011.664.89l.812 1.22A2 0 0018.07 7H19a2 0 012 2v9a2 0 01-2 2H5a2 0 01-2-2V9z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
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
            <div className="bg-white rounded-2xl p-4 shadow-xl relative">
              <select
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="w-full bg-transparent text-gray-800 focus:outline-none text-lg appearance-none"
              >
                <option value="">Select age</option>
                {Array.from({ length: 50 }, (_, i) => i + 18).map((age) => (
                  <option key={age} value={age.toString()}>{age}</option>
                ))}
              </select>
              <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          {/* Gender Selection */}
          <div className="space-y-4">
            <p className="text-white text-lg font-semibold text-center">What is your gender?</p>
            <div className="flex justify-center items-center space-x-8">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleGenderSelect('male')}
                className={`relative w-24 h-24 rounded-full flex flex-col items-center justify-center transition-all duration-300 ${
                  gender === 'male' 
                    ? 'bg-blue-500 shadow-lg ring-4 ring-blue-300' 
                    : 'bg-white/20 hover:bg-white/30'
                }`}
              >
                <div className={`absolute left-0 top-0 w-12 h-12 rounded-full ${
                  gender === 'male' ? 'bg-blue-600' : 'bg-blue-400'
                } transform -translate-x-2 -translate-y-2`} />
                <img 
                  src="/image1.png" 
                  alt="Male Avatar" 
                  className="w-16 h-16 rounded-full object-cover relative z-10 border-2 border-white"
                  onError={(e) => {
                    e.currentTarget.src = '/user.jpg'
                  }}
                />
                <span className="text-white text-sm font-semibold mt-2 relative z-10">Male</span>
              </motion.button>
              
              <span className="text-white/80 text-lg font-medium">Or</span>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleGenderSelect('female')}
                className={`relative w-24 h-24 rounded-full flex flex-col items-center justify-center transition-all duration-300 ${
                  gender === 'female' 
                    ? 'bg-pink-500 shadow-lg ring-4 ring-pink-300' 
                    : 'bg-white/20 hover:bg-white/30'
                }`}
              >
                <div className={`absolute left-0 top-0 w-12 h-12 rounded-full ${
                  gender === 'female' ? 'bg-pink-600' : 'bg-pink-400'
                } transform -translate-x-2 -translate-y-2`} />
                <img 
                  src="/image2.png" 
                  alt="Female Avatar" 
                  className="w-16 h-16 rounded-full object-cover relative z-10 border-2 border-white"
                  onError={(e) => {
                    e.currentTarget.src = '/user.jpg'
                  }}
                />
                <span className="text-white text-sm font-semibold mt-2 relative z-10">Female</span>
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
