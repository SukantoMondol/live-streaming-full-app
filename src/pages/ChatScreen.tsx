import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { HiOutlineArrowLeft, HiOutlineInformationCircle } from 'react-icons/hi'
import { PiGridFourLight, PiCameraLight, PiImageLight, PiMicrophoneLight, PiPaperPlaneRightLight } from 'react-icons/pi'
import { LuSmile } from 'react-icons/lu'

interface ChatScreenProps {
  onNavigate?: (screen: string) => void
  onBack?: () => void
}

const ChatScreen: React.FC<ChatScreenProps> = ({ onNavigate }) => {
  const [message, setMessage] = useState('')

  const messages = [
    {
      id: 1,
      sender: 'DANNY',
      text: 'Hello there!',
      time: '9:41',
      avatar: '/84630bf642061df96eee472eb9f1c4584c6dbdc8.png',
      type: 'text',
    },
    {
      id: 2,
      sender: 'DANNY',
      text: 'I was looking on Internet and I saw this Webflow template from you guys!',
      time: '9:41',
      avatar: '/84630bf642061df96eee472eb9f1c4584c6dbdc8.png',
      type: 'text',
    },
    {
      id: 3,
      sender: 'DANNY',
      text: '',
      time: '9:41',
      avatar: '/84630bf642061df96eee472eb9f1c4584c6dbdc8.png',
      type: 'card',
      card: {
        link: 'https://financetemplate.webflow.io',
        image: '/Rectangle 4562.png',
        title: 'Financelab X - Webflow',
        description: 'Ecommerce Website Template',
      },
    },
    {
      id: 4,
      sender: 'DANNY',
      text: 'We should catch up soon!We should catch up soon!We',
      time: '9:41',
      avatar: '/84630bf642061df96eee472eb9f1c4584c6dbdc8.png',
      type: 'text',
    },
    {
      id: 5,
      sender: 'John',
      text: 'Hi there! Nice to meet you!.',
      time: '9:41',
      avatar: '/thamble.png',
      type: 'text',
    },
    {
      id: 6,
      sender: 'John',
      text: 'I\'m John and today I\'m going to help you to find your perfect Webflow Template 🧑‍💻',
      time: '9:41',
      avatar: '/thamble.png',
      type: 'text',
    },
    {
      id: 7,
      sender: 'John',
      text: 'We should catch up soon!We should catch up soon!We should catch up soon!We should catch up soon!',
      time: '9:41',
      avatar: '/thamble.png',
      type: 'text',
    },
  ]

  return (
    <div
      className="w-full min-h-screen flex flex-col relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #E0F7FA 0%, #E1BEE7 100%)'
      }}
    >
      {/* Header */}
      <div className="relative z-40 bg-transparent pt-10 pb-4 px-4 flex items-center justify-between">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onNavigate?.('messages')}
          className="p-2 rounded-full"
        >
          <HiOutlineArrowLeft size={24} color="#333" />
        </motion.button>
        <div className="flex flex-col items-center">
          <p className="text-lg font-bold text-gray-800">DANNY</p>
          <p className="text-xs text-gray-600">Activ 19m ago</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="p-2 rounded-full"
        >
          <HiOutlineInformationCircle size={24} color="#333" />
        </motion.button>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-2 space-y-4 pb-20">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === 'John' ? 'justify-end' : 'justify-start'}`}
          >
            {msg.sender !== 'John' && (
              <img src={msg.avatar} alt="Avatar" className="w-8 h-8 rounded-full mr-2 self-end" />
            )}
            {msg.type === 'text' && (
              <div
                className={`max-w-[70%] p-3 rounded-xl ${
                  msg.sender === 'John'
                    ? 'bg-purple-600 text-white rounded-br-none'
                    : 'bg-gray-200 text-gray-800 rounded-bl-none'
                }`}
              >
                {msg.text}
              </div>
            )}
            {msg.type === 'card' && msg.card && (
              <div className="max-w-[70%] bg-white rounded-xl shadow-md overflow-hidden relative">
                <a href={msg.card.link} target="_blank" rel="noopener noreferrer" className="block">
                  <img src={msg.card.image} alt="Template" className="w-full h-auto object-cover" />
                  <div className="p-3">
                    <p className="text-xs text-blue-600 mb-1">{msg.card.link}</p>
                    <p className="font-semibold text-gray-800">{msg.card.title}</p>
                    <p className="text-sm text-gray-600">{msg.card.description}</p>
                  </div>
                </a>
                <button className="absolute top-3 right-3 p-1 bg-white/50 rounded-full">
                  <svg className="w-4 h-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.49 9 12c0-.49-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 0a3 3 0 115.367 2.684 3 3 0 01-5.367-2.684z"></path>
                  </svg>
                </button>
              </div>
            )}
            {msg.sender === 'John' && (
              <img src={msg.avatar} alt="Avatar" className="w-8 h-8 rounded-full ml-2 self-end" />
            )}
          </div>
        ))}
      </div>

      {/* Bottom Input Bar */}
      <div className="absolute bottom-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md px-4 py-3 flex items-center gap-2">
        <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} className="p-2 rounded-full">
          <PiGridFourLight size={24} color="#666" />
        </motion.button>
        <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} className="p-2 rounded-full">
          <PiCameraLight size={24} color="#666" />
        </motion.button>
        <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} className="p-2 rounded-full">
          <PiImageLight size={24} color="#666" />
        </motion.button>
        <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} className="p-2 rounded-full">
          <PiMicrophoneLight size={24} color="#666" />
        </motion.button>
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Message"
          className="flex-1 bg-gray-100 rounded-full px-4 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-400"
        />
        <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} className="p-2 rounded-full">
          <LuSmile size={24} color="#666" />
        </motion.button>
        <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} className="p-2 rounded-full">
          <PiPaperPlaneRightLight size={24} color="#666" />
        </motion.button>
      </div>
    </div>
  )
}

export default ChatScreen
