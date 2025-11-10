import React, { useState } from 'react'
import FooterBar from '../components/FooterBar'

interface CreateAgencyPageProps {
  onNavigate?: (screen: string) => void
  onBack?: () => void
}

const CreateAgencyPage: React.FC<CreateAgencyPageProps> = ({ onNavigate, onBack }) => {
  const [formData, setFormData] = useState({
    worldLiveId: '',
    verificationCode: '',
    country: '',
    description: '',
    whatsapp: '',
    hasExperience: 'yes',
    otherPlatforms: '',
    proofOfCooperation: null
  })

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleApply = () => {
    console.log('Applying with data:', formData)
    // Handle application logic here
  }

  return (
    <div
      className="w-full min-h-screen flex flex-col relative overflow-hidden"
      style={{
        maxWidth: '430px',
        
        background: 'linear-gradient(180deg, #E8F8F0 0%, #F5E8FF 100%)',
        opacity: 1
      }}
    >
      {/* Header */}
      <div className="relative z-40 pt-12 pb-4 px-6">
        <div className="flex items-center justify-between">
          <button
            onClick={onBack}
            className="w-8 h-8 flex items-center justify-center"
          >
            <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 className="text-xl font-bold text-black">Create an Agency</h1>
          <div className="w-8"></div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-6 pb-20 overflow-y-auto">
        {/* Form Fields */}
        <div className="space-y-4 mb-6">
          {/* Your WorldLive id */}
          <div>
            <label className="block text-black text-sm font-medium mb-2">
              *Your WorldLive id
            </label>
            <input
              type="text"
              placeholder="ID Number"
              value={formData.worldLiveId}
              onChange={(e) => handleInputChange('worldLiveId', e.target.value)}
              className="w-full px-4 py-3 bg-gray-200 rounded-lg border-none focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          {/* WorldLive Verification Code */}
          <div>
            <label className="block text-black text-sm font-medium mb-2">
              WorldLive Verification Code
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Verification Code"
                value={formData.verificationCode}
                onChange={(e) => handleInputChange('verificationCode', e.target.value)}
                className="flex-1 px-4 py-3 bg-gray-200 rounded-lg border-none focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <button
                className="px-6 py-3 rounded-lg text-white font-medium"
                style={{
                  background: 'linear-gradient(135deg, #FF6B9D 0%, #C44569 100%)'
                }}
              >
                Get
              </button>
            </div>
          </div>

          {/* Country */}
          <div>
            <label className="block text-black text-sm font-medium mb-2">
              Country
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="Please enter Country"
                value={formData.country}
                onChange={(e) => handleInputChange('country', e.target.value)}
                className="w-full px-4 py-3 bg-gray-200 rounded-lg border-none focus:outline-none focus:ring-2 focus:ring-purple-500 pr-10"
              />
              <svg className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-black text-sm font-medium mb-2">
              Description
            </label>
            <input
              type="text"
              placeholder="Please Add"
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              className="w-full px-4 py-3 bg-gray-200 rounded-lg border-none focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          {/* WhatsApp */}
          <div>
            <label className="block text-black text-sm font-medium mb-2">
              WhatsApp
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="Please fill in whatsApp with country code"
                value={formData.whatsapp}
                onChange={(e) => handleInputChange('whatsapp', e.target.value)}
                className="w-full px-4 py-3 bg-gray-200 rounded-lg border-none focus:outline-none focus:ring-2 focus:ring-purple-500 pr-10"
              />
              <svg className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>

        {/* Experience Section */}
        <div 
          className="rounded-xl p-6 mb-6"
          style={{
            background: 'linear-gradient(135deg, #E9D5FF 0%, #FCE7F3 100%)'
          }}
        >
          <h3 className="text-lg font-bold text-black mb-2">Experience</h3>
          <p className="text-gray-600 text-sm mb-4">Add your experience</p>
          
          {/* Radio Buttons */}
          <div className="flex gap-6 mb-4">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="hasExperience"
                value="yes"
                checked={formData.hasExperience === 'yes'}
                onChange={(e) => handleInputChange('hasExperience', e.target.value)}
                className="w-4 h-4 text-purple-600"
              />
              <span className="text-black">Yes</span>
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="hasExperience"
                value="no"
                checked={formData.hasExperience === 'no'}
                onChange={(e) => handleInputChange('hasExperience', e.target.value)}
                className="w-4 h-4 text-purple-600"
              />
              <span className="text-black">No</span>
            </label>
          </div>

          {/* Name of other Platforms */}
          <div className="mb-4">
            <label className="block text-black text-sm font-medium mb-2">
              Name of other Platforms:
            </label>
            <input
              type="text"
              placeholder="Please enter"
              value={formData.otherPlatforms}
              onChange={(e) => handleInputChange('otherPlatforms', e.target.value)}
              className="w-full px-2 py-2 bg-transparent border-b border-gray-400 focus:outline-none focus:border-purple-500"
            />
          </div>

          {/* Proof of cooperation */}
          <div>
            <label className="block text-black text-sm font-medium mb-2">
              Proof of cooperation:(optional)
            </label>
            <div className="w-24 h-24 bg-gray-200 rounded-lg flex items-center justify-center">
              <svg className="w-8 h-8 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Apply Button */}
        <div className="mb-8">
          <button
            onClick={handleApply}
            className="w-full py-4 rounded-lg text-white font-semibold text-lg"
            style={{
              background: 'linear-gradient(135deg, #FF6B9D 0%, #C44569 100%)'
            }}
          >
            Apply
          </button>
        </div>

        {/* Warm Tips Section */}
        <div className="bg-white rounded-xl p-6">
          <h3 className="text-lg font-bold text-black mb-4">Warm Tips :</h3>
          <ol className="space-y-2 text-sm text-black">
            <li className="flex gap-2">
              <span className="font-semibold">1.</span>
              <span>Plz invite 5 valid hosts at least within a month after registration.</span>
            </li>
            <li className="flex gap-2">
              <span className="font-semibold">2.</span>
              <span>Valid host: Live for over 2 hours daily at least on one day within a week.</span>
            </li>
            <li className="flex gap-2">
              <span className="font-semibold">3.</span>
              <span>If active valid hosts is less than 5 in a month, platform holds the right to take follow-up action to the agency</span>
            </li>
          </ol>
        </div>
      </div>

      {/* Footer Bar */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 z-50">
        <FooterBar onNavigate={onNavigate} />
      </div>
    </div>
  )
}

export default CreateAgencyPage
