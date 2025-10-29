import React from 'react'
import { motion } from 'framer-motion'

interface AuthenticationPageProps {
  onNavigate?: (screen: string) => void
  onBack?: () => void
}

const AuthenticationPage: React.FC<AuthenticationPageProps> = ({ onNavigate, onBack }) => {
  const authOptions = [
    {
      id: 'face',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM21 9V7L15 7.5V9H21ZM3 9V7L9 7.5V9H3ZM12 7.5C9.5 7.5 7.5 9.5 7.5 12C7.5 14.5 9.5 16.5 12 16.5C14.5 16.5 16.5 14.5 16.5 12C16.5 9.5 14.5 7.5 12 7.5ZM12 9C13.4 9 14.5 10.1 14.5 11.5C14.5 12.9 13.4 14 12 14C10.6 14 9.5 12.9 9.5 11.5C9.5 10.1 10.6 9 12 9ZM6.5 10.5C5.7 10.5 5 11.2 5 12C5 12.8 5.7 13.5 6.5 13.5C7.3 13.5 8 12.8 8 12C8 11.2 7.3 10.5 6.5 10.5ZM17.5 10.5C16.7 10.5 16 11.2 16 12C16 12.8 16.7 13.5 17.5 13.5C18.3 13.5 19 12.8 19 12C19 11.2 18.3 10.5 17.5 10.5Z" fill="white"/>
        </svg>
      ),
      title: "Face Authentication",
      description: "Please complete real person...",
      buttonText: "Go"
    },
    {
      id: 'phone',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M6.62 10.79C8.06 13.62 10.38 15.94 13.21 17.38L15.41 15.18C15.69 14.9 16.08 14.82 16.43 14.93C17.55 15.3 18.75 15.5 20 15.5C20.55 15.5 21 15.95 21 16.5V20C21 20.55 20.55 21 20 21C10.61 21 3 13.39 3 4C3 3.45 3.45 3 4 3H7.5C8.05 3 8.5 3.45 8.5 4C8.5 5.25 8.7 6.45 9.07 7.57C9.18 7.92 9.1 8.31 8.82 8.59L6.62 10.79Z" fill="white"/>
          <path d="M15 2L13 4H11L9 2H7L9 4H11L13 2H15Z" fill="white"/>
        </svg>
      ),
      title: "Bind a Phone",
      description: "Please bind mobile number...",
      buttonText: "Bind"
    },
    {
      id: 'agency',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="white"/>
          <path d="M2 17L12 22L22 17" stroke="white" strokeWidth="2" fill="none"/>
          <path d="M2 12L12 17L22 12" stroke="white" strokeWidth="2" fill="none"/>
          <circle cx="12" cy="7" r="2" fill="white"/>
        </svg>
      ),
      title: "Join Agency",
      description: "Please enter agency invite code",
      buttonText: "Join"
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
      <div className="flex-1 px-6">
        {/* My Authentication Section */}
        <div className="mb-8">
          <h2 className="text-black text-lg font-bold mb-3">My Authentication</h2>
          <div className="flex items-start justify-between">
            <div className="flex-1 mr-4">
              <p className="text-black text-sm leading-relaxed">
                To protect you and other account security. we recommend you to complete verification.
              </p>
            </div>
            <div className="relative">
              {/* Illustration */}
              <div className="relative w-32 h-24">
                {/* Phone */}
                <div className="absolute top-2 left-4 w-16 h-20 bg-white rounded-lg shadow-sm">
                  <div className="p-2">
                    <div className="text-xs font-bold text-center mb-1">VPN</div>
                    <div className="text-xs text-center mb-2">N</div>
                    <div className="flex justify-center">
                      <div className="w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                          <path d="M18 8H20C20.55 8 21 8.45 21 9V21C21 21.55 20.55 22 20 22H4C3.45 22 3 21.55 3 21V9C3 8.45 3.45 8 4 8H6M9 8H15M12 2V8M12 2L9 5M12 2L15 5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Small lock */}
                <div className="absolute top-0 right-6 w-4 h-4 bg-blue-300 rounded-full flex items-center justify-center">
                  <svg width="8" height="8" viewBox="0 0 24 24" fill="none">
                    <path d="M19 11H5C3.9 11 3 11.9 3 13V20C3 21.1 3.9 22 5 22H19C20.1 22 21 21.1 21 20V13C21 11.9 20.1 11 19 11ZM12 17C11.45 17 11 16.55 11 16S11.45 15 12 15S13 15.45 13 16S12.55 17 12 17ZM18 10V7C18 4.79 16.21 3 14 3H10C7.79 3 6 4.79 6 7V10" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>

                {/* Character */}
                <div className="absolute bottom-0 right-2">
                  <div className="w-8 h-12 bg-yellow-400 rounded-t-full relative">
                    <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-6 h-6 bg-yellow-400 rounded-full"></div>
                    <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-yellow-300 rounded-full"></div>
                  </div>
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-6 h-4 bg-yellow-600 rounded-full"></div>
                  <div className="absolute top-2 right-6 w-3 h-4 bg-yellow-400 rounded"></div>
                </div>

                {/* Gears */}
                <div className="absolute top-4 left-0 w-3 h-3 bg-blue-300 rounded-full flex items-center justify-center">
                  <svg width="6" height="6" viewBox="0 0 24 24" fill="none">
                    <path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" stroke="white" strokeWidth="2"/>
                    <path d="M19.4 15C19.2669 15.3016 19.2272 15.6362 19.286 15.9606C19.3448 16.285 19.4995 16.5843 19.73 16.82L19.79 16.88C19.976 17.0657 20.1235 17.2863 20.2241 17.5291C20.3248 17.7719 20.3766 18.0322 20.3766 18.295C20.3766 18.5578 20.3248 18.8181 20.2241 19.0609C20.1235 19.3037 19.976 19.5243 19.79 19.71L19.73 19.77C19.4943 20.0005 19.195 20.1552 18.8706 20.214C18.5462 20.2728 18.2116 20.2331 17.91 20.1C17.6084 19.9669 17.3551 19.7464 17.18 19.47L17.12 19.41C16.8843 19.1743 16.7296 18.875 16.6708 18.5506C16.612 18.2262 16.6517 17.8916 16.7848 17.59L16.84 17.49" stroke="white" strokeWidth="2"/>
                  </svg>
                </div>
                <div className="absolute bottom-4 left-2 w-2 h-2 bg-blue-300 rounded-full"></div>
                <div className="absolute top-8 right-0 w-2 h-2 bg-blue-300 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Authentication Options */}
        <div className="space-y-4">
          {authOptions.map((option, index) => (
            <motion.div
              key={option.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-gray-100 rounded-xl p-4 shadow-sm flex items-center"
            >
              {/* Icon */}
              <div 
                className="w-12 h-12 rounded-full flex items-center justify-center mr-4"
                style={{
                  background: 'linear-gradient(135deg, #87CEEB 0%, #DDA0DD 100%)'
                }}
              >
                {option.icon}
              </div>

              {/* Content */}
              <div className="flex-1">
                <h3 className="text-black text-base font-bold mb-1">{option.title}</h3>
                <p className="text-gray-600 text-sm">{option.description}</p>
              </div>

              {/* Button */}
              <button 
                onClick={() => {
                  if (option.id === 'phone') {
                    onNavigate?.('photo-upload')
                  }
                }}
                className="px-6 py-2 rounded-lg text-white text-sm font-medium"
                style={{
                  background: 'linear-gradient(135deg, #87CEEB 0%, #DDA0DD 100%)'
                }}
              >
                {option.buttonText}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default AuthenticationPage
