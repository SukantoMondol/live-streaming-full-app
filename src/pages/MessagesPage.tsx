import React from 'react'
import FooterBar from '../components/FooterBar'

interface MessagesPageProps {
  onNavigate?: (screen: string) => void
  onBack?: () => void
}

const MessagesPage: React.FC<MessagesPageProps> = ({ onNavigate }) => {
  const messageCategories = [
    { 
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M18 3a1 1 0 00-1.447-.894L1.447 8.106A1 1 0 002 10h4a1 1 0 011 1v4a1 1 0 001.447.894l10.106-5.053A1 1 0 0018 10V3z" clipRule="evenodd" />
        </svg>
      ), 
      label: 'Official', 
      bgColor: 'bg-purple-600' 
    },
    { 
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
        </svg>
      ), 
      label: 'Event', 
      bgColor: 'bg-gradient-to-br from-pink-500 to-orange-500' 
    },
    { 
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
          <path d="M10 12.586l4.243 4.243a1 1 0 001.414-1.414L11.414 11l4.243-4.243a1 1 0 00-1.414-1.414L10 9.586 5.757 5.343a1 1 0 00-1.414 1.414L8.586 11l-4.243 4.243a1 1 0 001.414 1.414L10 12.586z" />
        </svg>
      ), 
      label: 'Event', 
      bgColor: 'bg-blue-400' 
    },
    { 
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a4 4 0 00-4 4h8a4 4 0 00-4-4z" clipRule="evenodd" />
        </svg>
      ), 
      label: 'Support', 
      bgColor: 'bg-green-400' 
    },
  ]

  const messages = [
    {
      id: 1,
      avatar: '/thamble.png',
      name: 'System Notifications',
      message: 'Hello! Are you available for toni...',
      time: '2:58 PM',
      unread: 2,
      isSystem: true,
    },
    {
      id: 2,
      avatar: '/Rectangle 22.png',
      name: 'Chloe',
      message: 'Hello! Are you available for toni...',
      time: '2:58 PM',
      unread: 2,
    },
    {
      id: 3,
      avatar: '/Rectangle 22.png',
      name: 'Danny',
      message: 'Have a good one!',
      time: '3:02 PM',
      read: true,
    },
    {
      id: 4,
      avatar: '/Rectangle 22.png',
      name: 'Chris',
      message: 'Hello! Are you available for toni...',
      time: '2:58 PM',
      unread: 2,
    },
    {
      id: 5,
      avatar: '/Rectangle 22.png',
      name: 'Chloe',
      message: 'Hello! Are you available for toni...',
      time: '2:58 PM',
      unread: 2,
    },
    {
      id: 6,
      avatar: '/Rectangle 22.png',
      name: 'Danny',
      message: 'Have a good one!',
      time: '3:02 PM',
      read: true,
    },
  ]

  return (
    <div
      className="w-full min-h-screen flex flex-col relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #D1FAE5 0%, #E9D5FF 100%)'
      }}
    >

      {/* Messages Header */}
      <div className="relative z-10 px-6 pt-12 pb-4">
        <h1 className="text-3xl font-bold text-black">Messages</h1>
      </div>

      {/* Category Icons */}
      <div className="relative z-10 px-6 flex justify-between mt-4">
        {messageCategories.map((category, index) => (
          <div key={index} className="flex flex-col items-center">
            <div className={`w-14 h-14 rounded-full flex items-center justify-center text-white ${category.bgColor}`}>
              {category.icon}
            </div>
            <p className="text-xs text-black mt-2">{category.label}</p>
          </div>
        ))}
      </div>

      {/* Message List */}
      <div className="flex-1 overflow-y-auto mt-6 px-6 space-y-4 pb-20">
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            onClick={() => onNavigate?.('chat-screen')}
            className="flex items-center py-2 cursor-pointer hover:bg-white/20 rounded-lg transition-colors"
          >
            <div className="relative w-12 h-12 rounded-full overflow-hidden bg-white flex-shrink-0">
              <img src={msg.avatar} alt={msg.name} className="w-full h-full object-cover" />
            </div>
            <div className="ml-4 flex-1">
              <p className="font-bold text-black">{msg.name}</p>
              <p className="text-sm text-gray-700 flex items-center">
                {msg.read && (
                  <svg className="w-4 h-4 text-blue-500 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
                {msg.message}
              </p>
            </div>
            <div className="flex flex-col items-end ml-4">
              <p className="text-xs text-gray-500">{msg.time}</p>
              {msg.unread && (
                <div className="mt-1 w-5 h-5 bg-purple-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">{msg.unread}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Footer Bar */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 z-50">
        <FooterBar onNavigate={onNavigate} />
      </div>
    </div>
  )
}

export default MessagesPage
