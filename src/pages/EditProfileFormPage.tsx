import React, { useState } from 'react'
import { motion } from 'framer-motion'
import FooterBar from '../components/FooterBar'

interface EditProfileFormPageProps {
  onNavigate?: (screen: string) => void
  onBack?: () => void
}

const EditProfileFormPage: React.FC<EditProfileFormPageProps> = ({ onNavigate }) => {
  const [formData, setFormData] = useState({
    name: 'Vishal Kumar',
    dateOfBirth: '',
    location: '',
    bio: ''
  })

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  return (
    <div
      className="w-full min-h-screen flex flex-col relative overflow-hidden"
      style={{
        maxWidth: '430px',
        
        background: 'linear-gradient(180deg, #3B82F6 0%, #8B5CF6 50%, #EC4899 100%)',
        margin: '0 auto'
      }}
    >
      {/* Header */}
      <div className="relative z-40 pt-12 pb-6 px-6 flex items-center justify-between">
        <button 
          onClick={() => onNavigate?.('profile-edit')}
          className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center"
        >
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className="text-xl font-bold text-white">Edit Profile</h1>
        <div className="w-8 h-8"></div>
      </div>

      {/* Profile Picture Section */}
      <div className="relative z-40 flex justify-center mb-8">
        <div className="relative">
          <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-lg">
            <img src="/Rectangle 22.png" alt="Profile" className="w-full h-full object-cover" />
          </div>
          <button className="absolute -bottom-2 -right-2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg">
            <svg className="w-6 h-6 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      </div>

      {/* Form Fields */}
      <div className="flex-1 px-6 pb-20">
        <div className="space-y-6">
          {/* Name Field */}
          <div>
            <label className="block text-white text-sm font-medium mb-2">Name</label>
            <div 
              className="rounded-xl p-4 flex items-center gap-3"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0.1) 100%)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.2)'
              }}
            >
              <svg className="w-5 h-5 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                className="flex-1 bg-transparent text-purple-600 placeholder-purple-400 focus:outline-none"
                placeholder="Name"
              />
            </div>
          </div>

          {/* Date of Birth Field */}
          <div>
            <label className="block text-white text-sm font-medium mb-2">Date of Birth</label>
            <div 
              className="rounded-xl p-4 flex items-center gap-3"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0.1) 100%)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.2)'
              }}
            >
              <svg className="w-5 h-5 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
              </svg>
              <input
                type="text"
                value={formData.dateOfBirth}
                onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                className="flex-1 bg-transparent text-purple-600 placeholder-purple-400 focus:outline-none"
                placeholder="Date of Birth"
              />
            </div>
          </div>

          {/* Location Field */}
          <div>
            <label className="block text-white text-sm font-medium mb-2">Location</label>
            <div 
              className="rounded-xl p-4 flex items-center gap-3"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0.1) 100%)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.2)'
              }}
            >
              <svg className="w-5 h-5 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => handleInputChange('location', e.target.value)}
                className="flex-1 bg-transparent text-purple-600 placeholder-purple-400 focus:outline-none"
                placeholder="Location"
              />
            </div>
          </div>

          {/* Bio Field */}
          <div>
            <label className="block text-white text-sm font-medium mb-2">Bio</label>
            <div 
              className="rounded-xl p-4"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0.1) 100%)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.2)'
              }}
            >
              <textarea
                value={formData.bio}
                onChange={(e) => handleInputChange('bio', e.target.value)}
                className="w-full bg-transparent text-purple-600 placeholder-purple-400 focus:outline-none resize-none"
                placeholder="Self Introduction"
                rows={4}
              />
            </div>
          </div>

          {/* Album Section */}
          <div>
            <label className="block text-white text-sm font-medium mb-2">Album (0/5)</label>
            <button 
              className="w-full h-24 rounded-xl flex items-center justify-center"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0.1) 100%)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.2)'
              }}
            >
              <svg className="w-8 h-8 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="absolute bottom-4 left-6 right-6 z-40">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onNavigate?.('profile-edit')}
          className="w-full py-4 rounded-xl text-purple-600 font-semibold text-lg"
          style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.7) 100%)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.3)'
          }}
        >
          Save
        </motion.button>
      </div>

      {/* Footer Bar */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 z-50">
        <FooterBar onNavigate={onNavigate} />
      </div>
    </div>
  )
}

export default EditProfileFormPage
